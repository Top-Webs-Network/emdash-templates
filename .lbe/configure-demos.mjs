import {readFileSync,writeFileSync} from "node:fs";
function configure(key, [suffix,d1,kv], raw, astro) {
 const worker="lbe-emdash-demo-"+key+"-"+suffix;
 const cfg=JSON.parse(raw.replace(/^\s*\/\/.*$/gm,"").replace(/,\s*([}\]])/g,"$1"));
 const db=cfg.d1_databases?.find(x=>x.binding==="DB"),r2=cfg.r2_buckets?.find(x=>x.binding==="MEDIA");
 if(!db||!r2||cfg.main!=="./src/worker.ts")throw Error("Unexpected upstream config: "+key);
 Object.assign(cfg,{name:worker,workers_dev:false,preview_urls:false});
 Object.assign(db,{database_name:worker.replace(/^lbe-/,"lbe-d1-"),database_id:d1});
 r2.bucket_name=worker.replace(/^lbe-/,"lbe-r2-");
 cfg.kv_namespaces=[...(cfg.kv_namespaces||[]).filter(x=>x.binding!=="SESSION"),{binding:"SESSION",id:kv}];
 cfg.send_email=[{name:"EMAIL",allowed_sender_addresses:["login@localbusinessedge.com"]}];
 const i='import emdash from "emdash/astro";',s='storage: r2({ binding: "MEDIA" }),';
 if(!astro.includes(i)||!astro.includes(s)||astro.includes("cloudflareEmail"))throw Error("Unexpected upstream email config: "+key);
 return [JSON.stringify(cfg,null,2)+"\n",astro.replace(i,'import { cloudflareEmail } from "@emdash-cms/cloudflare/plugins";\n'+i).replace(s,s+'\n\t\t\tplugins: [cloudflareEmail({ from: { email: "login@localbusinessedge.com", name: "Local Business Edge" } })],')];
}
const demos={
  "starter": [
    "9aa4e0",
    "7cd08a83-5f7f-4b21-a9c4-a47877d5c4f7",
    "edc95ce40d3f4dd890e227ed0dc4aba9"
  ],
  "blog": [
    "3d97b1",
    "5354ac59-4bb6-4ff8-a072-c3a546d140b2",
    "c6a4650a0123471f8e885b7db7164249"
  ],
  "marketing": [
    "e6b2d6",
    "0d32456e-2d11-42ec-aade-2acb7b7ae833",
    "66c0453d8ab24777ac9238c30a25e36e"
  ],
  "portfolio": [
    "81a550",
    "9b7992da-da10-4364-9b28-a1301fba2c63",
    "fdd3d9b2591f435584b26910f948c4f9"
  ]
};
for(const [key,v] of Object.entries(demos)){
 const w=key+"-cloudflare/wrangler.jsonc",a=key+"-cloudflare/astro.config.mjs";
 const [wc,ac]=configure(key,v,readFileSync(w,"utf8"),readFileSync(a,"utf8"));
 writeFileSync(w,wc);writeFileSync(a,ac);
}
