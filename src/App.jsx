import { Routes, Route } from 'react-router-dom';
import ScrollManager from './components/ScrollManager.jsx';
import { RequireAuth, GuestOnly } from './components/AuthGuard.jsx';
import { useLanguageSync } from './i18n/index.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import GuideCourse from './pages/GuideCourse.jsx';
import Guides from './pages/Guides.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Cabinet from './pages/Cabinet.jsx';
import Course from './pages/Course.jsx';
import Lesson from './pages/Lesson.jsx';
import Profile from './pages/Profile.jsx';
import Results from './pages/cabinet/Results.jsx';
import Tasks from './pages/cabinet/Tasks.jsx';
import Schedule from './pages/cabinet/Schedule.jsx';
import Assistant from './pages/cabinet/Assistant.jsx';
import Payments from './pages/cabinet/Payments.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  useLanguageSync();
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/biz-haqimizda" element={<About />} />
        <Route path="/gidlik-kursi" element={<GuideCourse />} />
        <Route path="/gidlar-uchun" element={<Guides />} />
        <Route element={<GuestOnly />}>
          <Route path="/kirish" element={<Login />} />
          <Route path="/royxat" element={<Register />} />
        </Route>
        <Route path="/parolni-tiklash" element={<ForgotPassword />} />
        <Route element={<RequireAuth />}>
          <Route path="/kabinet" element={<Cabinet />} />
          <Route path="/kabinet/kurs" element={<Course />} />
          <Route path="/kabinet/dars" element={<Lesson />} />
          <Route path="/kabinet/natijalar" element={<Results />} />
          <Route path="/kabinet/topshiriqlar" element={<Tasks />} />
          <Route path="/kabinet/jadval" element={<Schedule />} />
          <Route path="/kabinet/ai-yordamchi" element={<Assistant />} />
          <Route path="/kabinet/tolovlar" element={<Payments />} />
          <Route path="/kabinet/profil" element={<Profile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
