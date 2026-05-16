import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Cpu, Usb, Send, Trash2, Code, Download, FileJson, FileCode } from 'lucide-react';
import { cn } from './lib/utils';
import { Toast, ToastType } from './components/Toast';
import { Modal } from './components/Modal';

interface Stm32Project {
  id: number;
  name: string;
  mcuFamily: string;
  mcuPart: string;
  vid: number;
  pid: number;
  iocContent: string;
  mainContent: string;
  cdcIfContent: string;
  createdAt: string;
}

const API_BASE = '/api/projects';

export default function App() {
  const [projects, setProjects] = useState<Stm32Project[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    mcuFamily: 'STM32F4',
    mcuPart: 'STM32F405RGTx',
    vid: '0483',
    pid: '5740'
  });
  const [selectedProject, setSelectedProject] = useState<Stm32Project | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Custom UI feedback state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as ToastType });
  const [modal, setModal] = useState({ show: false, id: -1 });

  const fetchProjects = async () => {
    try {
      const res = await axios.get(API_BASE);
      setProjects(res.data);
    } catch (e) {
      showToast('获取项目列表失败', 'error');
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const showToast = (message: string, type: ToastType) => {
    setToast({ show: true, message, type });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) {
      showToast('请输入项目名称', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(API_BASE, {
        ...formData,
        vid: parseInt(formData.vid, 16),
        pid: parseInt(formData.pid, 16)
      });
      showToast('项目生成成功！', 'success');
      setProjects([res.data, ...projects]);
      setSelectedProject(res.data);
      setFormData({ ...formData, name: '' });
    } catch (e) {
      showToast('生成失败', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${API_BASE}/${modal.id}`);
      showToast('项目已删除', 'success');
      setProjects(projects.filter(p => p.id !== modal.id));
      if (selectedProject?.id === modal.id) setSelectedProject(null);
    } catch (e) {
      showToast('删除失败', 'error');
    } finally {
      setModal({ show: false, id: -1 });
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            STM32F4 USB CDC 生成器
          </h1>
          <p className="mt-3 text-slate-400 text-lg">
            快速开发 USB 虚拟串口通信固件，支持自动生成 .ioc 配置文件
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-10 w-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center">
                <Usb className="h-5 w-5 text-indigo-400" />
              </div>
            ))}
          </div>
          <span className="text-slate-500 text-sm flex items-center">Powered by STM32 HAL</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Section */}
        <section className="lg:col-span-4 space-y-8">
          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl shadow-xl">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Cpu className="text-indigo-400" /> 项目配置
            </h2>
            <form onSubmit={handleCreate} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">项目名称</label>
                <input
                  type="text"
                  placeholder="MyUSBProject"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">MCU 系列</label>
                  <select 
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none"
                    value={formData.mcuFamily}
                    onChange={e => setFormData({ ...formData, mcuFamily: e.target.value })}
                  >
                    <option>STM32F4</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">具体型号</label>
                  <input
                    type="text"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none"
                    value={formData.mcuPart}
                    onChange={e => setFormData({ ...formData, mcuPart: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">USB VID (Hex)</label>
                  <input
                    type="text"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none"
                    value={formData.vid}
                    onChange={e => setFormData({ ...formData, vid: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">USB PID (Hex)</label>
                  <input
                    type="text"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none"
                    value={formData.pid}
                    onChange={e => setFormData({ ...formData, pid: e.target.value })}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
              >
                {loading ? "正在生成..." : <><Send className="w-5 h-5" /> 生成代码</>}
              </button>
            </form>
          </div>

          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/50 space-y-4">
             <h2 className="text-xl font-semibold mb-2">生成记录</h2>
             <div class="space-y-3 max-h-64 overflow-y-auto pr-2">
               {projects.map(p => (
                 <div 
                   key={p.id}
                   onClick={() => setSelectedProject(p)}
                   className={cn(
                     "group p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center",
                     selectedProject?.id === p.id ? "bg-indigo-600/10 border-indigo-500" : "bg-slate-800/40 border-slate-700 hover:border-slate-500"
                   )}
                 >
                   <div class="flex items-center gap-3">
                     <FileJson class="w-5 h-5 text-slate-400 group-hover:text-indigo-400" />
                     <span class="font-medium truncate max-w-[120px]">{p.name}</span>
                   </div>
                   <button 
                    onClick={(e) => { e.stopPropagation(); setModal({ show: true, id: p.id }); }}
                    className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                   >
                     <Trash2 class="w-4 h-4" />
                   </button>
                 </div>
               ))}
               {projects.length === 0 && <p className="text-slate-500 text-center py-8">暂无生成记录</p>}
             </div>
          </div>
        </section>

        {/* Preview Section */}
        <main className="lg:col-span-8">
           {selectedProject ? (
             <motion.div 
               initial={{ opacity: 0, scale: 0.98 }}
               animate={{ opacity: 1, scale: 1 }}
               className="h-full flex flex-col p-8 rounded-3xl border border-slate-800 bg-slate-900/50 shadow-2xl overflow-hidden"
             >
               <div class="flex items-center justify-between mb-8">
                 <div class="flex items-center gap-4">
                   <div class="p-3 bg-indigo-500/10 rounded-2xl">
                     <FileCode class="w-6 h-6 text-indigo-400" />
                   </div>
                   <div>
                     <h3 class="text-2xl font-bold">{selectedProject.name}</h3>
                     <p class="text-slate-500 text-sm">{selectedProject.mcuPart} / VID:0x{selectedProject.vid.toString(16).toUpperCase()}</p>
                   </div>
                 </div>
                 <div class="flex gap-2">
                    <button class="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all">
                      <Download class="w-4 h-4" /> 导出全部
                    </button>
                 </div>
               </div>

               <div class="flex-1 space-y-6 overflow-y-auto pr-4">
                 {[
                   { name: 'main.c', content: selectedProject.mainContent },
                   { name: 'usbd_cdc_if.c', content: selectedProject.cdcIfContent },
                   { name: `${selectedProject.name}.ioc`, content: selectedProject.iocContent }
                 ].map(file => (
                   <div key={file.name} class="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                     <div class="bg-slate-900 px-6 py-3 border-b border-slate-800 flex justify-between items-center">
                       <span class="text-sm font-mono text-indigo-300">{file.name}</span>
                       <button onClick={() => { navigator.clipboard.writeText(file.content); showToast('已复制到剪切板', 'success'); }} class="text-xs text-slate-500 hover:text-slate-300">复制</button>
                     </div>
                     <pre class="p-6 text-sm font-mono text-slate-300 overflow-x-auto">
                       <code>{file.content}</code>
                     </pre>
                   </div>
                 ))}
               </div>
             </motion.div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center p-8 rounded-3xl border border-dashed border-slate-700 bg-slate-900/20 text-slate-500">
               <Code className="w-16 h-16 mb-4 opacity-20" />
               <p className="text-xl">请在左侧配置并由于下方列表选择一个项目以预览代码</p>
             </div>
           )}
        </main>
      </div>

      <Toast 
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <Modal 
        show={modal.show}
        title="确认删除该项目？"
        message="删除后将无法恢复该项目的生成记录及其代码内容。"
        onConfirm={handleDelete}
        onCancel={() => setModal({ show: false, id: -1 })}
      />

      {/* Footer */}
      <footer className="text-center text-slate-600 text-sm pt-12 pb-6 border-t border-slate-900">
        &copy; 2024 STM32F4 USB CDC Project Generator. Designed with Vibe Coding.
      </footer>
    </div>
  );
}
