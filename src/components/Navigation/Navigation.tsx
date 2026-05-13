import { motion } from 'motion/react';
import logo from '../../assets/logo.svg';
import { Link, Outlet } from 'react-router-dom';

export default function Navigation() {
    return (
        <>
        <div>
              <div style={{ padding: '32px'}}>
                <Link  to="/">
                  <motion.img whileHover={{ rotate: 360, transition: { duration: 0.2 }}} transition={{ duration: 0.2 }} src={logo} style={{ height: '96px', width: 'auto'}} />
                </Link>
              </div>
        </div>
        <Outlet />
        </>
    );
}