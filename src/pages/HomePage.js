import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { token, logout } = useAuth();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoupons = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get('http://localhost:8080/api/v1/coupons', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setCoupons(response.data);
      } catch (err) {
        console.error("无法获取优惠券:", err);
        if (err.response && err.response.status === 403) {
          logout(); // 如果token失效，自动登出
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCoupons();
  }, [token, logout]);

  if (loading) return <p>正在加载优惠券...</p>;

  return (
    <div className="page-content">
      <h2>优惠券仪表盘</h2>
      <ul className="coupon-list">
        {coupons.length > 0 ? coupons.map(coupon => (
          <li key={coupon.id}>
            <strong>{coupon.title}</strong> ({coupon.code}) - 剩余: {coupon.remainingStock}
            <p>{coupon.description}</p>
            <small>由 {coupon.creator.username} 创建</small>
          </li>
        )) : <p>当前没有可用的优惠券。</p>}
      </ul>
    </div>
  );
}
