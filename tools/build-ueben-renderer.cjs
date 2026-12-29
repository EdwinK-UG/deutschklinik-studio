// Optional, only when rebuilding the standalone 3D sample. From the repo root:
// npm install --prefix /tmp/ueben3d --no-save three@0.160.0 @pixiv/three-vrm@3.0.0 esbuild@0.25.12
// node tools/build-ueben-renderer.cjs /tmp/ueben3d/node_modules
const fs=require('node:fs');
const path=require('node:path');
const modules=path.resolve(process.argv[2] || 'node_modules');
const esbuild=require(path.join(modules,'esbuild'));
const license=['three','@pixiv/three-vrm'].map(name=>fs.readFileSync(path.join(modules,name,'LICENSE'),'utf8')).join('\n');
esbuild.buildSync({
  stdin:{
    contents:"export {LivActor} from './tools/liv3d/liv3d.js'; export {Group, Scene, OrthographicCamera, PerspectiveCamera, HemisphereLight, DirectionalLight, WebGLRenderer, SRGBColorSpace, Vector3, Mesh, SphereGeometry, CylinderGeometry, BoxGeometry, TubeGeometry, CatmullRomCurve3, MeshStandardMaterial, MeshBasicMaterial, CircleGeometry, CanvasTexture, PlaneGeometry} from 'three';",
    resolveDir:process.cwd()
  },
  nodePaths:[modules],format:'esm',supported:{'template-literal':false},bundle:true,minify:true,legalComments:'inline',
  banner:{js:'/*! Optional exercise renderer. Deutschklinik LivActor (unchanged), three 0.160.0, @pixiv/three-vrm 3.0.0.\n'+license+'*/'},
  outfile:'grammatik/ueben/renderer.mjs'
});
