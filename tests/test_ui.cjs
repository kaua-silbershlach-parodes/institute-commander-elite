const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
test('company theme shell is installed',()=>{
  const html=fs.readFileSync(path.join(root,'ui/index.html'),'utf8');
  assert.match(html,/A Elite Estrangeira/);
  assert.match(html,/elite-home\.css/);
  assert.equal(fs.existsSync(path.join(root,'ui/src/css/elite-home.css')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/src/content/pricing-main.html')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/src/content/enterprise-main.html')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/src/css/pricing-escopo.css')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/src/css/enterprise-escopo.css')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/src/i18n-site/en.json')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/navigation/products-01.html')),true);
  assert.equal(fs.existsSync(path.join(root,'ui/app.js')),false);
});
test('release identity is reset to Institute Commander Elite 1.0.2',()=>{
  const conf=JSON.parse(fs.readFileSync(path.join(root,'src-tauri/tauri.conf.json'),'utf8'));
  assert.equal(conf.productName,'Institute Commander Elite');
  assert.equal(conf.version,'1.0.2');
  assert.equal(conf.identifier,'com.aeliteestrangeira.institutecommanderelite');
  assert.match(conf.plugins.updater.endpoints[0],/institute-commander-elite\/releases\/latest\/download\/latest\.json/);
});
