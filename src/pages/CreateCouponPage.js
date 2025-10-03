import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './FormStyles.css'; // 我们会创建一个通用的表单样式文件

export default function CreateCouponPage({ onNavigate }) {
  const { token } = useAuth();
  
  // 使用一个对象来管理所有表单字段的状态
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    code: '',
    couponType: 'PERCENTAGE_DISCOUNT', // 默认值
    value: '',
    totalStock: '',
    startDate: '',
    endDate: ''
  });
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // 当输入框内容变化时，更新formData state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    // 将部分字段转换为数字
    const submissionData = {
      ...formData,
      value: parseFloat(formData.value),
      totalStock: parseInt(formData.totalStock, 10)
    };

    try {
      await axios.post('http://localhost:8080/api/v1/coupons', submissionData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setMessage('优惠券创建成功！');
      // 成功后可以清空表单或跳转页面
      setTimeout(() => {
        onNavigate('/'); // 2秒后跳转到主页
      }, 2000);
    } catch (err) {
      console.error("创建优惠券失败:", err);
      if (err.response && err.response.data) {
        setError(`创建失败: ${err.response.data.message || '请检查输入'}`);
      } else {
        setError('创建失败，请稍后再试。');
      }
    }
  };

  return (
    <div className="page-content">
      <form onSubmit={handleSubmit} className="general-form">
        <h2>创建新的优惠券</h2>

        <input name="title" value={formData.title} onChange={handleChange} placeholder="标题 (e.g., 新生季九折优惠)" required />
        <input name="description" value={formData.description} onChange={handleChange} placeholder="详细描述" required />
        <input name="code" value={formData.code} onChange={handleChange} placeholder="唯一的兑换码 (e.g., WELCOME2025)" required />
        
        <select name="couponType" value={formData.couponType} onChange={handleChange}>
          <option value="PERCENTAGE_DISCOUNT">百分比折扣</option>
          <option value="FIXED_AMOUNT_REWARD">固定金额奖励</option>
          <option value="FREE_ITEM_VOUCHER">免费物品兑换券</option>
          <option value="SPECIAL_EVENT">特殊活动券</option>
        </select>
        
        <input name="value" type="number" value={formData.value} onChange={handleChange} placeholder="数值 (e.g., 0.9 or 100)" required />
        <input name="totalStock" type="number" value={formData.totalStock} onChange={handleChange} placeholder="总库存" required />
        
        <label>生效日期:</label>
        <input name="startDate" type="datetime-local" value={formData.startDate} onChange={handleChange} required />
        
        <label>过期日期:</label>
        <input name="endDate" type="datetime-local" value={formData.endDate} onChange={handleChange} required />

        <button type="submit">创建优惠券</button>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
}