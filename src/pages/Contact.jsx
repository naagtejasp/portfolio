import React, { Fragment, useReducer, useState } from 'react';
import { Button, Form, Input, message, notification, Typography } from 'antd';

const initialForm = { name: '', email: '', message: '' };

function formReducer(state, action) {
  switch (action.type) {
    case 'FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialForm;
    default:
      return state;
  }
}

export default function Contact() {
  const [formState, dispatch] = useReducer(formReducer, initialForm);
  const [form] = Form.useForm();
  const [sending, setSending] = useState(false);

  const onFinish = async () => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 600));
    setSending(false);
    message.success('Message sent successfully');
    notification.success({ message: 'Thanks!', description: 'I will get back to you soon.' });
    dispatch({ type: 'RESET' });
    form.resetFields();
  };

  return (
    <Fragment>
      <Typography.Title level={2}>Contact</Typography.Title>
      <Typography.Paragraph>Get in touch using the form below.</Typography.Paragraph>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={formState}
          >
            <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
              <Input
                value={formState.name}
                onChange={(e) => dispatch({ type: 'FIELD', field: 'name', value: e.target.value })}
              />
            </Form.Item>
            <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
              <Input
                value={formState.email}
                onChange={(e) => dispatch({ type: 'FIELD', field: 'email', value: e.target.value })}
              />
            </Form.Item>
            <Form.Item label="Message" name="message" rules={[{ required: true, message: 'Please enter a message' }]}>
              <Input.TextArea
                rows={5}
                value={formState.message}
                onChange={(e) => dispatch({ type: 'FIELD', field: 'message', value: e.target.value })}
              />
            </Form.Item>
            <Button htmlType="submit" type="primary" loading={sending}>Send</Button>
          </Form>
        </div>
        
      </div>
    </Fragment>
  );
}


