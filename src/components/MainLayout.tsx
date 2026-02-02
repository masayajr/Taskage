import type { Children, ReactNode } from "react";
import { LayoutDashboard, ListTodo, Settings, Sun, Moon, CheckCircle2 } from "lucide-react"; 
import type { User }  from "../App"  

type MainLayoutProps = {
    user: User; 
    onCurrentPage: 'Dashboard' | 'Task' | 'Settings'; 
    onNavigate: (page: 'Dashboard' | 'Task' | 'Settings') => void; 
    onLogout: () => void; 
    darkMode: boolean; 
    toggleDarkMode: () => void;
    children: ReactNode;
}
function MainLayout({ 
    user, 
    onCurrentPage, 
    onNavigate, 
    onLogout, 
    darkMode, 
    toggleDarkMode, 
    children 
}: MainLayoutProps) { 
    const navitems = [  
        {id: 'Dashboard' as const, label: 'Dashboard', icon: LayoutDashboard}, 
        {id: 'Task' as const, label: 'Tasks', icon: ListTodo}, 
        {id: 'Settings' as const, label: 'Settings', icon: Settings}, 
    ]; 

    return (
        <div className={`min-h-screen flex ${darkMode ? 'bg-slate-900' : 'bg-gray-100'}`}>
            {/* Sidebar */}
            <aside className={`hidden md:flex md:flex-col w-60 ${darkMode ? 'bg-slate-950' : 'bg-white'} border-r ${darkMode ? 'border-slate-800' : 'border-gray-200'} p-6`}>
                <div className="flex flex-col h-full">
                    {/* Logo Area */}
                    <div className="p-6 border-b border-slate-800"> 
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-white" />
                            </div>
                            <span className={`${darkMode ? 'text-slate-100' : 'text-gray-900'}`}>Taskage</span>
                        </div>

                    </div>
                    {/* Navigation */}
                    <nav className="flex-1">
                        <ul>
                        
                        </ul>
                    </nav>
                </div>
            </aside>
        </div>
    )
}    

export default MainLayout;