import React, { Fragment, useEffect, useMemo, useState } from 'react';
import { Card, Modal, Skeleton, Tag, Button, Progress, Popconfirm, Typography } from 'antd';
import { projects as staticProjects } from '../data/projects.js';

export default function Projects() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    // Simulate dynamic fetching with skeleton
    const t = setTimeout(() => {
      setItems(staticProjects);
      setLoading(false);
    }, 700);
    return () => clearTimeout(t);
  }, []);

  const avgProgress = useMemo(() => 92, []);

  return (
    <Fragment>
      <div className="flex items-center justify-between mb-4">
        <Typography.Title level={2} className="!mb-0">Projects</Typography.Title>
        <div className="w-40">
          <Progress percent={avgProgress} size="small" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(loading ? Array.from({ length: 3 }) : items).map((p, idx) => (
          <Card key={idx} title={loading ? <Skeleton.Input active size="small" /> : p.title}>
            {loading ? (
              <Skeleton active paragraph={{ rows: 3 }} />
            ) : (
              <div className="space-y-3">
                <p>{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tools.map((t) => (<Tag key={t}>{t}</Tag>))}
                </div>
                <div className="flex gap-2">
                  <Button type="primary" onClick={() => setActive(p)}>Learn More</Button>
                  <Popconfirm title="Open GitHub?" onConfirm={() => window.open(p.link, '_blank')}> 
                    <Button>GitHub</Button>
                  </Popconfirm>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      <Modal
        open={!!active}
        onCancel={() => setActive(null)}
        title={active?.title}
        footer={<Button onClick={() => setActive(null)}>Close</Button>}
      >
        <p>{active?.description}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {active?.tools?.map((t) => (<Tag key={t}>{t}</Tag>))}
        </div>
        {active?.link && (
          <Button className="mt-3" type="primary" onClick={() => window.open(active.link, '_blank')}>Open GitHub</Button>
        )}
      </Modal>
    </Fragment>
  );
}


