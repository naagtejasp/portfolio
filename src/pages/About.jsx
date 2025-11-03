import React, { Fragment } from 'react';
import { Typography, Progress, Timeline, Card } from 'antd';

export default function About() {
  return (
    <Fragment>
      <Typography.Title level={2}>About Me</Typography.Title>
      <Typography.Paragraph>
        Nagatejas P is a Computer Science and Engineering student with a passion for AI, machine learning,
        and full‑stack development. Projects focus on deep learning for real-world healthcare and productivity
        challenges using Python, React, and ML frameworks.
      </Typography.Paragraph>

      <div className="grid md:grid-cols-2 gap-6 my-8">
        <Card title="Skills">
          <ul className="list-disc ml-6">
            <li>Python, JavaScript</li>
            <li>React, TensorFlow, scikit-learn, Keras, Pandas, NumPy</li>
            <li>Node.js, Express.js, MongoDB, Firebase, REST APIs</li>
            <li>Deep Learning, CNNs, Data Preprocessing</li>
            <li>Git, GitHub, VS Code, OpenRouter</li>
          </ul>
        </Card>
        <Card title="Proficiency">
          <div className="space-y-3">
            <div>
              <div className="mb-1">React</div>
              <Progress percent={85} />
            </div>
            <div>
              <div className="mb-1">Python</div>
              <Progress percent={90} />
            </div>
            <div>
              <div className="mb-1">Machine Learning</div>
              <Progress percent={80} />
            </div>
          </div>
        </Card>
      </div>

      <Typography.Title level={3}>Education & Achievements</Typography.Title>
      <Timeline className="mt-4">
        <Timeline.Item>Computer Science & Engineering student</Timeline.Item>
        <Timeline.Item>AI projects in healthcare diagnostics</Timeline.Item>
        <Timeline.Item>Prodigy internship: scalable web apps & AI integrations</Timeline.Item>
      </Timeline>

      
    </Fragment>
  );
}


