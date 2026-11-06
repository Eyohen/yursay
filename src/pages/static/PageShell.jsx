/* eslint-disable react/prop-types */
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// Shared Navbar + <main> + Footer wrapper for the static public pages.
const PageShell = ({ children }) => (
  <div>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);

export default PageShell;
