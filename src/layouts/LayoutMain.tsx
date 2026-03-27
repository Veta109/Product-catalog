import type { FC, ReactNode } from 'react';
import "./Layout.scss";
import Navbar from '../components/Navbar/Navbar';

interface ILayoutMain {
    children: ReactNode;
}
const LayoutMain: FC<ILayoutMain> = ({ children }) => {
    return (
        <div className="layout-main">
            <Navbar />
            <main className="layout-main__content">
                <div className="container">{children}</div>
            </main>
        </div>
    );
};

export default LayoutMain;