import React, { useState, useEffect, useCallback } from 'react';
import { Drawer, Button, Badge, Table, Tag, Tooltip, Space, Empty } from 'antd';
import { FileTextOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import { apiLogger } from '../../api';
import type { ApiLogEntry } from '../../api';
import type { ColumnsType } from 'antd/es/table';
import './index.css';

const ApiLogPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState<ApiLogEntry[]>(() => apiLogger.getLogs());

  useEffect(() => {
    const unsubscribe = apiLogger.subscribe((newLogs) => {
      setLogs(newLogs);
    });
    return unsubscribe;
  }, []);

  const handleClear = useCallback(() => {
    apiLogger.clear();
  }, []);

  const errorCount = logs.filter((l) => !l.success).length;

  const columns: ColumnsType<ApiLogEntry> = [
    {
      title: '状态',
      dataIndex: 'success',
      key: 'status',
      width: 60,
      render: (success: boolean) =>
        success ? (
          <Tag color="success">OK</Tag>
        ) : (
          <Tag color="error">Fail</Tag>
        ),
    },
    {
      title: '方法',
      dataIndex: 'method',
      key: 'method',
      width: 60,
      render: (method: string) => (
        <Tag color="blue">{method}</Tag>
      ),
    },
    {
      title: '接口',
      dataIndex: 'url',
      key: 'url',
      ellipsis: true,
      render: (url: string) => {
        // 只显示路径部分
        try {
          const u = new URL(url);
          return (
            <Tooltip title={url}>
              <span className="log-url">{u.pathname}</span>
            </Tooltip>
          );
        } catch {
          return url;
        }
      },
    },
    {
      title: '参数',
      dataIndex: 'params',
      key: 'params',
      width: 180,
      ellipsis: true,
      render: (params: Record<string, unknown>) => {
        const text = Object.entries(params)
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => `${k}=${v}`)
          .join(', ');
        return (
          <Tooltip title={text || '无'}>
            <span className="log-params">{text || '-'}</span>
          </Tooltip>
        );
      },
    },
    {
      title: 'Code',
      dataIndex: 'responseCode',
      key: 'responseCode',
      width: 70,
      render: (code: string | null) =>
        code ? (
          <Tag color={code === '200' ? 'green' : 'orange'}>{code}</Tag>
        ) : (
          '-'
        ),
    },
    {
      title: '耗时',
      dataIndex: 'duration',
      key: 'duration',
      width: 75,
      render: (ms: number) => {
        const color = ms > 3000 ? '#f5222d' : ms > 1000 ? '#fa8c16' : '#52c41a';
        return <span style={{ color, fontWeight: 500 }}>{ms}ms</span>;
      },
    },
    {
      title: '时间',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 90,
      render: (ts: string) => {
        const d = new Date(ts);
        return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
      },
    },
    {
      title: '错误',
      dataIndex: 'errorMessage',
      key: 'errorMessage',
      width: 120,
      ellipsis: true,
      render: (msg: string | null) =>
        msg ? (
          <Tooltip title={msg}>
            <span style={{ color: '#f5222d' }}>{msg}</span>
          </Tooltip>
        ) : (
          '-'
        ),
    },
  ];

  return (
    <>
      <Tooltip title="API 调用日志">
        <Badge count={errorCount} size="small" offset={[-4, 4]}>
          <Button
            type="text"
            icon={<FileTextOutlined style={{ fontSize: 18 }} />}
            onClick={() => setOpen(true)}
            className="api-log-trigger"
            aria-label="查看 API 调用日志"
          />
        </Badge>
      </Tooltip>

      <Drawer
        title={
          <Space>
            <FileTextOutlined />
            <span>API 调用日志</span>
            <Tag>{logs.length} 条记录</Tag>
          </Space>
        }
        placement="bottom"
        height="60vh"
        open={open}
        onClose={() => setOpen(false)}
        extra={
          <Space>
            <Button
              size="small"
              icon={<ReloadOutlined />}
              onClick={() => setLogs(apiLogger.getLogs())}
            >
              刷新
            </Button>
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={handleClear}
            >
              清除
            </Button>
          </Space>
        }
      >
        {logs.length === 0 ? (
          <Empty description="暂无 API 调用记录" />
        ) : (
          <Table
            dataSource={logs}
            columns={columns}
            rowKey="id"
            size="small"
            pagination={{ pageSize: 50, hideOnSinglePage: true }}
            scroll={{ x: 800 }}
            rowClassName={(record) => (!record.success ? 'log-row-error' : '')}
          />
        )}
      </Drawer>
    </>
  );
};

export default ApiLogPanel;
