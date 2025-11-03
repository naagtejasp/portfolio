import React, { Fragment, useEffect, useLayoutEffect, useMemo } from 'react';
import { Button, Result, Typography } from 'antd';
import { motion } from 'framer-motion';

export default function Home() {
  useEffect(() => {
    // Virtual DOM conceptual demo: render effect only, no DOM mutations here
  }, []);

  useLayoutEffect(() => {
    // Synchronous DOM interaction example
    document.title = 'Nagatejas P | AI & Web Developer';
  }, []);

  const heroText = useMemo(() => 'AI & Web Developer', []);

  return (
    <Fragment>
      <section className="py-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Typography.Title level={1} className="!mb-1 !text-4xl md:!text-5xl">Nagatejas P</Typography.Title>
          <Typography.Title level={3} className="!mt-0 !text-2xl md:!text-3xl">{heroText}</Typography.Title>
          <Typography.Paragraph className="!text-base md:!text-lg">
            Building impactful, data-driven solutions with AI, deep learning, and modern web.
          </Typography.Paragraph>
          <div className="flex gap-3 mt-4">
            <Button
              type="primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </Button>
            <Button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </Button>
          </div>
        </motion.div>
      </section>

      <Result
        status="success"
        title="Thanks for visiting!"
        subTitle="Explore projects, skills, and get in touch below."
      />
    </Fragment>
  );
}


