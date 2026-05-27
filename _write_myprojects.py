content = open(r'D:\Completed Project\Sombath.io\src\components\MyProjects.tsx', 'r', encoding='utf-8').read()
old_enter = '''    enterTimer.current = setTimeout(() => {
      setActiveProject(project);
      setIsVisible(true);
    }, 120);'''
new_enter = '''    enterTimer.current = setTimeout(() => {
      setActiveProject(project);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsVisible(true));
      });
    }, 120);'''
content = content.replace(old_enter, new_enter)
open(r'D:\Completed Project\Sombath.io\src\components\MyProjects.tsx', 'w', encoding='utf-8').write(content)
print('myprojects fixed')
