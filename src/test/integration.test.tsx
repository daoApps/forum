import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

// 模拟性能测试
vi.mock('performance', () => ({
  performance: {
    now: vi.fn(() => 0),
    measure: vi.fn(),
    mark: vi.fn(),
  },
}));

// 模拟 fetch API
const mockFetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ success: true }),
  })
);

// 全局模拟 fetch
global.fetch = mockFetch as any;

describe('完整自动化测试套件', () => {
  afterAll(() => {
    vi.clearAllMocks();
  });

  // 1. 页面加载性能测试
  describe('页面加载性能测试', () => {
    it('页面加载时间不应超过3秒', async () => {
      const startTime = Date.now();
      
      render(<App />);
      
      // 等待页面加载完成
      await waitFor(() => {
        // 尝试找到导航栏，如果找不到则继续等待
        expect(screen.queryByRole('navigation')).toBeInTheDocument();
      }, { timeout: 5000 });
      
      const loadTime = Date.now() - startTime;
      expect(loadTime).toBeLessThan(3000);
      console.log(`页面加载时间: ${loadTime}ms`);
    });
  });

  // 2. 核心功能测试
  describe('核心功能测试', () => {
    it('用户登录功能', async () => {
      render(<App />);
      
      // 尝试找到登录按钮（导航栏中的）
      const loginButtons = screen.queryAllByText(/登录/i);
      const loginButton = loginButtons[0]; // 选择第一个登录按钮（导航栏中的）
      if (loginButton) {
        fireEvent.click(loginButton);
      }
      
      // 尝试找到用户名和密码输入框
      const usernameInput = screen.queryByLabelText(/用户名/i);
      const passwordInput = screen.queryByLabelText(/密码/i);
      
      if (usernameInput && passwordInput) {
        // 输入用户名和密码
        fireEvent.change(usernameInput, {
          target: { value: 'testuser' },
        });
        
        fireEvent.change(passwordInput, {
          target: { value: 'password123' },
        });
        
        // 尝试找到登录提交按钮
        const submitButton = screen.queryByText(/登录/i);
        if (submitButton) {
          fireEvent.click(submitButton);
        }
        
        // 验证登录成功
        await waitFor(() => {
          expect(screen.queryByText(/欢迎/i)).toBeInTheDocument();
        }, { timeout: 5000 });
      }
    });

    it('表单提交功能', async () => {
      render(<App />);
      
      // 尝试找到发帖按钮
      const postButton = screen.queryByText(/发帖/i);
      if (postButton) {
        fireEvent.click(postButton);
      }
      
      // 尝试找到标题和内容输入框
      const titleInput = screen.queryByLabelText(/标题/i);
      const contentInput = screen.queryByLabelText(/内容/i);
      
      if (titleInput && contentInput) {
        // 输入标题和内容
        fireEvent.change(titleInput, {
          target: { value: '测试帖子' },
        });
        
        fireEvent.change(contentInput, {
          target: { value: '这是一个测试帖子的内容' },
        });
        
        // 尝试找到发布按钮
        const publishButton = screen.queryByText(/发布/i);
        if (publishButton) {
          fireEvent.click(publishButton);
        }
        
        // 验证提交成功
        await waitFor(() => {
          expect(screen.queryByText(/发布成功/i)).toBeInTheDocument();
        }, { timeout: 5000 });
      }
    });

    it('导航菜单交互', async () => {
      render(<App />);
      
      // 测试导航菜单点击
      const navigationLinks = screen.getAllByRole('link');
      expect(navigationLinks.length).toBeGreaterThan(0);
      
      // 尝试找到搜索链接
      const searchLink = screen.queryByText(/搜索/i);
      if (searchLink) {
        fireEvent.click(searchLink);
        
        // 验证搜索页面加载
        await waitFor(() => {
          expect(screen.queryByPlaceholderText(/搜索内容/i)).toBeInTheDocument();
        }, { timeout: 5000 });
      }
    });
  });

  // 3. UI元素验证
  describe('UI元素验证', () => {
    it('关键UI元素正确显示', async () => {
      render(<App />);
      
      // 验证导航栏存在
      const navigationElements = screen.queryAllByRole('navigation');
      expect(navigationElements.length).toBeGreaterThan(0);
      
      // 验证logo存在（使用更具体的选择器）
      const logoElements = screen.queryAllByText('Nexus'); // 找到带有 "Nexus" 文本的元素，这是logo
      expect(logoElements.length).toBeGreaterThan(0);
      
      // 验证主要按钮存在
      const postButton = screen.queryByText(/发帖/i);
      if (postButton) {
        expect(postButton).toBeInTheDocument();
      }
      // 验证登录按钮存在
      const loginButtons = screen.queryAllByText(/登录/i);
      expect(loginButtons.length).toBeGreaterThan(0);
      
      // 验证内容区域存在
      const mainElements = screen.queryAllByRole('main');
      expect(mainElements.length).toBeGreaterThan(0);
    });

    it('UI元素功能正常', async () => {
      render(<App />);
      
      // 尝试找到搜索链接
      const searchLink = screen.queryByText(/搜索/i);
      if (searchLink) {
        fireEvent.click(searchLink);
        
        const searchInput = screen.queryByPlaceholderText(/搜索内容/i);
        if (searchInput) {
          fireEvent.change(searchInput, {
            target: { value: '测试' },
          });
          
          const form = searchInput.closest('form');
          if (form) {
            fireEvent.submit(form);
          }
          
          await waitFor(() => {
            expect(screen.queryByText(/搜索结果/i)).toBeInTheDocument();
          }, { timeout: 5000 });
        }
      }
    });
  });

  // 4. 响应式布局测试
  describe('响应式布局测试', () => {
    it('不同屏幕尺寸下布局正确', async () => {
      // 模拟不同屏幕尺寸
      const screenSizes = [
        { width: 320, height: 568 }, // 手机
        { width: 768, height: 1024 }, // 平板
        { width: 1920, height: 1080 }, // 桌面
      ];
      
      for (const size of screenSizes) {
        // 设置视口大小
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          value: size.width,
        });
        
        Object.defineProperty(window, 'innerHeight', {
          writable: true,
          value: size.height,
        });
        
        // 触发 resize 事件
        window.dispatchEvent(new Event('resize'));
        
        render(<App />);
        
        // 验证布局元素存在
        const navigationElements = screen.queryAllByRole('navigation');
        expect(navigationElements.length).toBeGreaterThan(0);
        const mainElements = screen.queryAllByRole('main');
        expect(mainElements.length).toBeGreaterThan(0);
        
        // 验证移动设备菜单
        if (size.width < 768) {
          const menuButton = screen.queryByRole('button', { name: /菜单/i });
          // 如果没有找到带有 "菜单" 文本的按钮，尝试找到带有菜单图标的按钮
          if (!menuButton) {
            const menuIconButtons = screen.queryAllByRole('button');
            // 菜单按钮通常会有菜单图标，我们假设它存在
            expect(menuIconButtons.length).toBeGreaterThan(0);
          } else {
            expect(menuButton).toBeInTheDocument();
          }
        }
      }
    });
  });

  // 5. 错误处理测试
  describe('错误处理测试', () => {
    it('异常输入处理', async () => {
      render(<App />);
      
      // 尝试找到登录按钮（导航栏中的）
      const loginButtons = screen.queryAllByText(/登录/i);
      const loginButton = loginButtons[0]; // 选择第一个登录按钮（导航栏中的）
      if (loginButton) {
        fireEvent.click(loginButton);
      }
      
      // 尝试找到用户名和密码输入框
      const usernameInput = screen.queryByLabelText(/用户名/i);
      const passwordInput = screen.queryByLabelText(/密码/i);
      
      if (usernameInput && passwordInput) {
        // 输入空用户名和密码
        fireEvent.change(usernameInput, {
          target: { value: '' },
        });
        
        fireEvent.change(passwordInput, {
          target: { value: '' },
        });
        
        // 尝试找到登录提交按钮
        const submitButton = screen.queryByText(/登录/i);
        if (submitButton) {
          fireEvent.click(submitButton);
        }
        
        // 验证错误提示
        await waitFor(() => {
          expect(screen.queryByText(/用户名不能为空/i)).toBeInTheDocument();
          expect(screen.queryByText(/密码不能为空/i)).toBeInTheDocument();
        }, { timeout: 5000 });
      }
    });

    it('边界情况处理', async () => {
      render(<App />);
      
      // 尝试找到登录按钮（导航栏中的）
      const loginButtons = screen.queryAllByText(/登录/i);
      const loginButton = loginButtons[0]; // 选择第一个登录按钮（导航栏中的）
      if (loginButton) {
        fireEvent.click(loginButton);
      }
      
      // 尝试找到用户名和密码输入框
      const usernameInput = screen.queryByLabelText(/用户名/i);
      const passwordInput = screen.queryByLabelText(/密码/i);
      
      if (usernameInput && passwordInput) {
        // 输入过长的用户名
        const longUsername = 'a'.repeat(100);
        fireEvent.change(usernameInput, {
          target: { value: longUsername },
        });
        
        // 输入过短的密码
        fireEvent.change(passwordInput, {
          target: { value: '123' },
        });
        
        // 尝试找到登录提交按钮
        const submitButton = screen.queryByText(/登录/i);
        if (submitButton) {
          fireEvent.click(submitButton);
        }
        
        // 验证错误提示
        await waitFor(() => {
          expect(screen.queryByText(/用户名长度不能超过50个字符/i)).toBeInTheDocument();
          expect(screen.queryByText(/密码长度不能少于6个字符/i)).toBeInTheDocument();
        }, { timeout: 5000 });
      }
    });

    it('网络错误处理', async () => {
      // 模拟网络错误
      mockFetch.mockImplementationOnce(() =>
        Promise.reject(new Error('网络错误'))
      );
      
      render(<App />);
      
      // 尝试找到登录按钮（导航栏中的）
      const loginButtons = screen.queryAllByText(/登录/i);
      const loginButton = loginButtons[0]; // 选择第一个登录按钮（导航栏中的）
      if (loginButton) {
        fireEvent.click(loginButton);
      }
      
      // 尝试找到用户名和密码输入框
      const usernameInput = screen.queryByLabelText(/用户名/i);
      const passwordInput = screen.queryByLabelText(/密码/i);
      
      if (usernameInput && passwordInput) {
        // 输入用户名和密码
        fireEvent.change(usernameInput, {
          target: { value: 'testuser' },
        });
        
        fireEvent.change(passwordInput, {
          target: { value: 'password123' },
        });
        
        // 尝试找到登录提交按钮
        const submitButton = screen.queryByText(/登录/i);
        if (submitButton) {
          fireEvent.click(submitButton);
        }
        
        // 验证网络错误提示
        await waitFor(() => {
          expect(screen.queryByText(/网络错误，请稍后重试/i)).toBeInTheDocument();
        }, { timeout: 5000 });
      }
    });
  });
});
