import React, { Fragment, Suspense, lazy, useMemo } from 'react';
import { Button, Drawer, Typography, BackTop, ConfigProvider, Spin, message, notification, theme as antdTheme } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useTheme } from './state/ThemeContext.jsx';
import PropTypes from 'prop-types';

// Code-splitting with React.lazy
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

function NavItem({ to, label, onClick }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault();
        const id = to.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        onClick && onClick();
      }}
      className="px-3 py-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
    >
      {label}
    </a>
  );
}

NavItem.propTypes = {
  to: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
};

function Navbar() {
  const { mode, toggle } = useTheme();
  const [api, contextHolder] = message.useMessage();
  const [notifApi, notifContextHolder] = notification.useNotification();
  const [open, setOpen] = React.useState(false);

  const onNotify = () => {
    api.success('Theme toggled');
    notifApi.open({ message: 'Welcome', description: 'Explore the portfolio!', placement: 'topRight' });
  };

  return (
    <Fragment>
      {contextHolder}
      {notifContextHolder}
      <div className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-[#0b0f1a]/70 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold text-lg" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }}>Nagatejas P</a>
          <div className="hidden md:flex items-center gap-4">
            <NavItem to="#home" label="Home" />
            <NavItem to="#about" label="About" />
            <NavItem to="#projects" label="Projects" />
            <NavItem to="#contact" label="Contact" />
            <Button size="small" onClick={() => { toggle(); onNotify(); }}>
              {mode === 'dark' ? 'Light' : 'Dark'} Mode
            </Button>
          </div>
          <Button className="md:hidden" icon={<MenuOutlined />} onClick={() => setOpen(true)} />
        </div>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="Menu" placement="right">
        <div className="flex flex-col gap-3">
          <NavItem to="#home" label="Home" onClick={() => setOpen(false)} />
          <NavItem to="#about" label="About" onClick={() => setOpen(false)} />
          <NavItem to="#projects" label="Projects" onClick={() => setOpen(false)} />
          <NavItem to="#contact" label="Contact" onClick={() => setOpen(false)} />
          <Button onClick={() => { toggle(); setOpen(false); onNotify(); }}>{mode === 'dark' ? 'Light' : 'Dark'} Mode</Button>
        </div>
      </Drawer>
    </Fragment>
  );
}

export default function App() {
  const { mode } = useTheme();

  const theme = useMemo(() => ({
    algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: '#3b82f6',
      borderRadius: 8,
      fontSize: 16,
    },
  }), [mode]);

  return (
    <ConfigProvider theme={theme}>
      <Fragment>
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-10">
          <Suspense fallback={<div className="flex items-center justify-center py-20"><Spin size="large" /></div>}>
            <motion.section id="home" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }}>
              <Home />
            </motion.section>
            <motion.section id="about" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }} className="pt-20">
              <About />
            </motion.section>
            <motion.section id="projects" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }} className="pt-20">
              <Projects />
            </motion.section>
            <motion.section id="contact" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }} className="pt-20">
              <Contact />
            </motion.section>
          </Suspense>
        </main>
        <footer className="border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <Typography.Text>
              © {new Date().getFullYear()} Nagatejas P. All rights reserved.
            </Typography.Text>
            <div className="flex items-center gap-4 text-sm">
              <a href="mailto:pnagatejas@gmail.com" className="hover:underline">Email</a>
              <a href="https://github.com/naagtejasp" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              <a href="https://www.linkedin.com/in/nagatejas-p-446870250/" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
            </div>
          </div>
          <BackTop />
        </footer>
      </Fragment>
    </ConfigProvider>
  );
}


