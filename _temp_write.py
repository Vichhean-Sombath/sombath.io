content = open(r'D:\Completed Project\Sombath.io\src\components\MyProjects.tsx', 'r', encoding='utf-8').read()
content = content.replace(
    'onMouseEnter={() => handleEnter(project)}',
    'onMouseEnter={(e) => { handleEnter(project); e.currentTarget.style.borderColor = \"rgba(255,255,255,0.35)\"; e.currentTarget.style.background = \"rgba(255,255,255,0.04)\"; }}'
)
content = content.replace(
    'onMouseLeave={handleLeave}',
    'onMouseLeave={(e) => { handleLeave(); e.currentTarget.style.borderColor = \"rgba(255,255,255,0.12)\"; e.currentTarget.style.background = \"rgba(255,255,255,0.02)\"; }}'
)
open(r'D:\Completed Project\Sombath.io\src\components\MyProjects.tsx', 'w', encoding='utf-8').write(content)
print('done')
