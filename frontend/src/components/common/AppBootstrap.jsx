import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUser } from '../../store/authSlice';
import { fetchCart } from '../../store/cartSlice';

const AppBootstrap = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('accessToken')) {
      dispatch(fetchUser());
    }
    dispatch(fetchCart());
  }, [dispatch]);

  return children;
};

export default AppBootstrap;
