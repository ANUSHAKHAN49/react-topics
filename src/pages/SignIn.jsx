import React from 'react';
import { Button, Form, Input } from 'antd';
import {useNavigate} from 'react-router'

const SignIn = () => {
 const navigate = useNavigate()

    const onFinish = values => {
  console.log('Success:', values);
  if(values.email === "anushakhan47231@gmail.com" && values.password === "123456"){
    localStorage.setItem('isLoggedIn' , true);
    localStorage.setItem('user',JSON.stringify(values))
    navigate('/')
  }
};

    return(
  <Form
    name="basic"
    labelCol={{ span: 8 }}
    wrapperCol={{ span: 16 }}
    style={{ maxWidth: 600 , marginTop:'200px',marginLeft:'210px'}}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    autoComplete="off"
  >
    <Form.Item
      label="Email"
      name="email"
      rules={[{ required: true, message: 'Please input your email!' }]}
    >
      <Input />
    </Form.Item>

    <Form.Item
      label="Password"
      name="password"
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password />
    </Form.Item>
<Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form.Item>
    

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Register
      </Button>
    </Form.Item>
  </Form>
) };
export default SignIn;