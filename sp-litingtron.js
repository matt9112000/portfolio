const liTingtronAtlas = {
 coat: (u, v) => [(460 - 267 * u) / 1254, (315 + 74 * v) / 1254],
 cuff: (u, v) => [(970 + 31 * v) / 1254, (990 + 24 * u) / 1254],
 skin: (u, v) => [(970 + 19 * u) / 1254, (1060 + 40 * v) / 1254]
};

function loadLiTingtron(T, scene, draw, shareTexture) {
 const character = new T.Group();
 scene.add(character);
 character.visible = false;

 // Read the two unlit primitives and embedded PNG exported by build-litingtron.py.
 async function load() {
  const response = await fetch('assets/litingtron.glb?v=crisp-plaid');
  if (!response.ok) throw new Error('LiTingtron model unavailable');
  const data = await response.arrayBuffer();
  const header = new DataView(data);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2) {
   throw new Error('Invalid LiTingtron GLB');
  }
  const jsonBytes = header.getUint32(12, true);
  const doc = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 20, jsonBytes)));
  const binary = 28 + jsonBytes;
  const image = doc.images[0];
  const pixels = doc.bufferViews[image.bufferView];
  const url = URL.createObjectURL(new Blob([
   new Uint8Array(data, binary + pixels.byteOffset, pixels.byteLength)
  ], {type: image.mimeType}));
  let map;
  try {
   map = await new T.TextureLoader().loadAsync(url);
  } finally {
   URL.revokeObjectURL(url);
  }
  map.flipY = false;
  map.colorSpace = T.SRGBColorSpace;
  map.minFilter = map.magFilter = T.NearestFilter;
  map.generateMipmaps = false;
  map.needsUpdate = true;
  shareTexture(map);

  function attribute(index, width) {
   const accessor = doc.accessors[index];
   const view = doc.bufferViews[accessor.bufferView];
   return new T.BufferAttribute(
    new Float32Array(data, binary + view.byteOffset, accessor.count * width), width
   );
  }

  for (const {attributes} of doc.meshes[0].primitives) {
   const geometry = new T.BufferGeometry();
   const positions = attribute(attributes.POSITION, 3);
   const upperBody = [];
   for (let i = 0; i < positions.count; i += 3) {
    const triangle = [i, i + 1, i + 2];
    if (triangle.every(vertex =>
     Math.abs(positions.getX(vertex)) < .256 && positions.getY(vertex) > .85)) {
     upperBody.push(...triangle);
    }
   }
   geometry.setAttribute('position', positions);
   geometry.setIndex(upperBody);
   const textured = attributes.TEXCOORD_0 !== undefined;
   if (textured) geometry.setAttribute('uv', attribute(attributes.TEXCOORD_0, 2));
   else geometry.setAttribute('color', attribute(attributes.COLOR_0, 3));
   const material = new T.MeshBasicMaterial({
    color: new T.Color().setRGB(1.15, 1.15, 1.15),
    map: textured ? map : null, vertexColors: !textured, side: T.DoubleSide, toneMapped: false
   });
   if (!textured) {
    // The torso's side and back triangles used flat colors in the original GLB.
    const colors = geometry.getAttribute('color');
    const coatPanels = [], remaining = [];
    for (let i = 0; i < upperBody.length; i += 3) {
     const triangle = upperBody.slice(i, i + 3);
     const isCoat = triangle.every(vertex =>
      positions.getY(vertex) <= 949 / 600 + .00001 && colors.getX(vertex) < .04);
     (isCoat ? coatPanels : remaining).push(...triangle);
    }
    geometry.setIndex(remaining);
    const coatGeometry = new T.BufferGeometry();
    const coatUVs = [];
    for (let i = 0; i < positions.count; i++) {
     coatUVs.push(
      (1900 + 1210 * positions.getX(i)) / 2508,
      (562 + 1254 * (949 / 600 - positions.getY(i))) / 2508
     );
    }
    coatGeometry.setAttribute('position', positions);
    coatGeometry.setAttribute('uv', new T.Float32BufferAttribute(coatUVs, 2));
    coatGeometry.setIndex(coatPanels);
    const coat = new T.Mesh(coatGeometry, new T.MeshBasicMaterial({
     map, side: T.DoubleSide, toneMapped: false
    }));
    coat.position.y = -1.43;
    character.add(coat);
   }
   const mesh = new T.Mesh(geometry, material);
   mesh.position.y = -1.43;
   character.add(mesh);
  }
  const sleeveMaterial = new T.MeshBasicMaterial({
   color: new T.Color().setRGB(1.15, 1.15, 1.15), map, vertexColors: true, side: T.DoubleSide, toneMapped: false
  });
  for (const side of [-1, 1]) {
   // One continuous sleeve follows the dropped shoulder and bends forward.
   const rows = [
    [.150, .090, -.018, .074, .075],
    [.203, -.025, -.003, .091, .083],
    [.228, -.205, .027, .087, .080],
    [.231, -.380, .074, .078, .061],
    [.206, -.536, .162, .073, .057],
    [.181, -.692, .250, .068, .053]
   ];
   const vertices = [], colors = [], uvs = [], indices = [];
   const sides = 10;
   for (const [j, [x, y, z, width, depth]] of rows.entries()) {
    for (let i = 0; i < sides; i++) {
     const angle = i / sides * Math.PI * 2;
     const front = Math.cos(angle);
     vertices.push(side * (x + width * Math.sin(angle)), y, z + depth * front);
     // Align the plaid with the length and cross section of the sleeve.
     const sleeveLength = (rows[0][1] - y) / (rows[0][1] - rows.at(-1)[1]);
     uvs.push(...liTingtronAtlas.coat(sleeveLength, .5 + .5 * Math.sin(angle)));
     const light = .57 + .43 * Math.max(0, front);
     colors.push(light, light, light);
     if (j) {
      const k = (i + 1) % sides;
      const a = (j - 1) * sides + i, b = (j - 1) * sides + k;
      const c = j * sides + k, d = j * sides + i;
      indices.push(a, b, c, a, c, d);
     }
    }
   }
   const geometry = new T.BufferGeometry();
   geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
   geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
   geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
   geometry.setIndex(indices);
   character.add(new T.Mesh(geometry, sleeveMaterial));
  }
  draw();
 }
 load().catch(error => console.warn('Could not load LiTingtron', error));

 // The portrait sits behind the first-person camera in the same scene.
 function place(camera, visible = true) {
  character.visible = visible;
  if (!visible) return;
  const mobile = innerWidth / innerHeight <= .8;
  const focal = innerHeight / (2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)));
  const distance = 28;
  const unitsPerPixel = distance / focal;
  const size = Math.min(innerHeight * (mobile ? .81 : 1.31), innerWidth * (mobile ? 2.02 : 1.36));
  const x = mobile ? 0 : innerWidth * .228;
  const y = innerHeight * (mobile ? .020 : -.217);
  character.position.set(camera.position.x + x * unitsPerPixel,
   camera.position.y + y * unitsPerPixel, camera.position.z + distance);
  character.scale.setScalar(size * unitsPerPixel / 1.15);
  character.rotation.set(.07, Math.PI + Math.atan2(x, focal), 0, "YXZ");
 }
 return place;
}
