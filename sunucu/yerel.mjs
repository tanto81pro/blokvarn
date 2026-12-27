import {Miniflare} from 'miniflare';
const mf=new Miniflare({port:8799,host:'127.0.0.1',modules:true,scriptPath:'worker.js',compatibilityDate:'2026-10-01',bindings:{DENE:'1'},durableObjects:{ODA:{className:'Oda',useSQLite:true},LISTE:{className:'Liste',useSQLite:true}}});
await mf.ready;console.log('hazir');
