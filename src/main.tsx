import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#60a5fa',
          colorInfo: '#60a5fa',
          colorBgContainer: 'rgba(30, 41, 59, 0.8)',
          colorBgElevated: '#1e293b',
          colorBgLayout: '#0f172a',
          colorText: '#f1f5f9',
          colorTextSecondary: '#94a3b8',
          colorTextTertiary: '#64748b',
          colorTextQuaternary: '#475569',
          colorBorder: 'rgba(148, 163, 184, 0.12)',
          colorBorderSecondary: 'rgba(148, 163, 184, 0.06)',
          borderRadius: 12,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans SC', sans-serif",
        },
        components: {
          Card: {
            borderRadiusLG: 24,
            colorBgContainer: 'rgba(255, 255, 255, 0.05)',
          },
          Button: {
            borderRadius: 10,
          },
          Cascader: {
            colorBgContainer: 'rgba(255, 255, 255, 0.05)',
            colorBgElevated: '#1e293b',
          },
          Drawer: {
            colorBgElevated: '#1e293b',
          },
          Table: {
            colorBgContainer: 'transparent',
            colorFillAlter: 'rgba(255, 255, 255, 0.02)',
          },
          Tag: {
            colorBgContainer: 'rgba(255, 255, 255, 0.06)',
          },
          Tooltip: {
            colorBgSpotlight: '#334155',
          },
        },
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>,
)
