/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { RecordWritingPage } from './pages/RecordWritingPage';
import { OnlineAcademicSupportPage } from './pages/OnlineAcademicSupportPage';
import { ThesisDissertationPage } from './pages/ThesisDissertationPage';
import { InternationalStudentsPage } from './pages/InternationalStudentsPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ServicesPage } from './pages/ServicesPage';
import { CoursesPage } from './pages/CoursesPage';
import { AssignmentHelpPage } from './pages/AssignmentHelpPage';
import { OnlineAssignmentsPage } from './pages/OnlineAssignmentsPage';
import { GalleryPage } from './pages/GalleryPage';
import { PrivacyPolicyPage, TermsConditionsPage } from './pages/LegalPages';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          {/* 8 Primary Navigation Sections */}
          <Route path="record-writing" element={<RecordWritingPage />} />
          <Route path="online-academic-support" element={<OnlineAcademicSupportPage />} />
          <Route path="thesis-dissertation" element={<ThesisDissertationPage />} />
          <Route path="international-students" element={<InternationalStudentsPage />} />
          <Route path="our-work" element={<OurWorkPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />

          {/* Preserved Secondary Routes */}
          <Route path="services" element={<ServicesPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="assignment-help" element={<AssignmentHelpPage />} />
          <Route path="online-assignments" element={<OnlineAssignmentsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-and-conditions" element={<TermsConditionsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
