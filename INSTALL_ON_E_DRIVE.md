# تثبيت منصة موروث على القرص E

افتح PowerShell داخل مجلد المشروع ثم نفذ:

```powershell
cd E:\moroth-platform
npm config set registry https://registry.npmjs.org/
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm cache clean --force
npm install
npm run dev
```

ثم افتح:

http://localhost:3000

> لا يتم تضمين node_modules داخل ملف ZIP لأنها تُثبت محليًا عبر npm install.
