import { Route, Routes } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import AddMenu from "./pages/admin/AddMenu";
import AvailableMenu from "./pages/admin/AvailableMenu";
import Feedback from "./pages/admin/feedback";
import NotAvailableMenu from "./pages/admin/NotAvailableMenu";
import PaymentSummary from "./pages/admin/PaymentSummary";
import RegisterAdmin from "./pages/admin/RegisterAdmin";
import RegisterStaff from "./pages/admin/RegisterStaff";
import UserDetails from "./pages/admin/UserDetails";
import ViewOrders from "./pages/admin/ViewOrders";
import CustomerMenu from "./pages/customer/CustomerMenu";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FulfilledOrders from "./pages/staff/FulfilledOrders";
import PendingOrders from "./pages/staff/PendingOrders";
import StaffAvailableMenu from "./pages/staff/StaffAvailableMenu";
import StaffFeedback from "./pages/staff/StaffFeedback";
import StaffNotAvailableMenu from "./pages/staff/StaffNotAvailableMenu";


function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin/register-staff" element={<RegisterStaff />} />
        <Route path="/admin/register-admin" element={<RegisterAdmin />} />
        <Route path="/admin/add-menu" element={<AddMenu />} />
        <Route path="/admin/view-feedback" element={<Feedback/>} />
        <Route path="/admin/view-payments" element={<PaymentSummary/>} />
        <Route path="/admin/view-Orders" element={<ViewOrders/>} />
        <Route path="/admin/view-available-menu" element={<AvailableMenu/>} />
        <Route path="/admin/view-not-available-menu" element={<NotAvailableMenu/>} />
        <Route path="/admin/user-details" element={<UserDetails/>} />


        <Route path="/staff/view-available-menu" element={<StaffAvailableMenu/>} />
        <Route path="/staff/view-not-available-menu" element={<StaffNotAvailableMenu/>} />
        <Route path="/staff/view-pending-orders" element={<PendingOrders/>} />
        <Route path="/staff/view-fulfilled-orders" element={<FulfilledOrders/>} />
        <Route path= "/staff/view-feedback" element={<StaffFeedback/>} />


        <Route path= "/customer/customer-menu" element={<CustomerMenu/>} />
      
      </Routes>
    </div>
  );
}

export default App;
