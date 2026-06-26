
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './App.css';
import RoomForm from './components/Rooms';
import HomePage from './components/Home';
import Reg from './components/Register';
import Log from './components/Login';
import AdminDashboard from './components/AdminInterface';
import FinesForm from './components/Fines';
import RoomAllocationForm from './components/RoomAllocation';
import LeaveRequestForm from './components/LeaveRequest';
import AttendanceForm from './components/Attendance';
import StaffForm from './components/Staff';
import AdminForm from './components/Admin';
import PaymentForm from './components/Payments';
import StudentForm from './components/Students';
import UserLogin from './components/UserLogin';
import UserRegister from './components/UserRegister';
import QueryInterface from './components/UserInterface';
import MainView from './components/ViewInterface';
import StudentRoomView from './components/StudentRoomView';
import AttendanceSummaryView from './components/AttendanceSummary';
import LeaveRequestsView from './components/LeaveRequestsView';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage/>}></Route>
          <Route path='/admin-register' element={<Reg/>}></Route>
          <Route path='/admin-login' element = {<Log/>}></Route>
          <Route path='/admin-interface' element ={<AdminDashboard/>}></Route>
          <Route path='/api/fines' element={<FinesForm/>}></Route>
          <Route path='/api/room_allocation' element={<RoomAllocationForm/>}></Route>
          <Route path='/api/leave_requests' element={<LeaveRequestForm/>}></Route>
          <Route path='/add/attendance2' element={<AttendanceForm/>}></Route>
          <Route path='api/staff' element={<StaffForm/>}></Route>
          <Route path='/api/rooms' element={<RoomForm/>}></Route>
          <Route path='api/admin' element={<AdminForm/>}></Route>
          <Route path='api/payments' element={<PaymentForm/>}></Route>
          <Route path='api/students' element={<StudentForm/>}></Route>
          <Route path='user-login' element={<UserLogin/>}></Route>
          <Route path='user-register' element={<UserRegister/>}></Route>
          <Route path='/user-interface' element={<QueryInterface/>}></Route>
          <Route path='/views' element={<MainView/>}></Route>
          <Route path='api/views/student-room' element={<StudentRoomView/>}></Route>
          <Route path='api/views/attendance-summary' element={<AttendanceSummaryView/>}></Route>
          <Route path='api/views/leave-requests' element={<LeaveRequestsView/>}></Route>
          
          
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
