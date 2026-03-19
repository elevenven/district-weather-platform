import React from 'react';
import { Card, Alert, Typography, Steps } from 'antd';
import { KeyOutlined, CloudOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text, Link } = Typography;

const ApiKeySetup: React.FC = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        background: '#f0f2f5',
      }}
    >
      <Card
        style={{
          maxWidth: 560,
          width: '100%',
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <CloudOutlined style={{ fontSize: 48, color: '#1677ff' }} />
          <Title level={3} style={{ marginTop: 12, marginBottom: 4 }}>
            天气平台
          </Title>
          <Paragraph type="secondary">
            请先配置和风天气 JWT 凭据以使用本平台
          </Paragraph>
        </div>

        <Alert
          message="未检测到 API 凭据"
          description="本应用需要和风天气 (QWeather) 的 JWT 凭据来获取天气数据。"
          type="warning"
          showIcon
          icon={<KeyOutlined />}
          style={{ marginBottom: 24 }}
        />

        <Steps
          direction="vertical"
          current={-1}
          items={[
            {
              title: '注册和风天气账号',
              description: (
                <span>
                  前往{' '}
                  <Link href="https://dev.qweather.com/" target="_blank">
                    dev.qweather.com
                  </Link>{' '}
                  注册开发者账号（免费）
                </span>
              ),
            },
            {
              title: '获取 JWT 凭据',
              description:
                '在控制台创建项目，获取 Private Key、Key ID 和 Project ID',
            },
            {
              title: '配置环境变量',
              description: (
                <span>
                  在项目根目录创建 <Text code>.env</Text> 文件，添加：
                  <br />
                  <Text code>VITE_QWEATHER_API_HOST=你的API_Host</Text>
                  <br />
                  <Text code>VITE_QWEATHER_KEY_ID=你的Key_ID</Text>
                  <br />
                  <Text code>VITE_QWEATHER_PROJECT_ID=你的Project_ID</Text>
                  <br />
                  <Text code>VITE_QWEATHER_PRIVATE_KEY=你的Private_Key</Text>
                </span>
              ),
            },
            {
              title: '重启开发服务器',
              description: (
                <span>
                  运行 <Text code>npm run dev</Text> 重新启动
                </span>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default ApiKeySetup;
