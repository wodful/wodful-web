import { Header } from '@/components/Header';
import { EventShell } from '@/components/event/EventShell';
import { PublicLayout } from '@/components/public/PublicLayout';
import useAuth from '@/hooks/useAuth';
import Analytics from '@/pages/private/Analytics';
import Category from '@/pages/private/Category';
import Championship from '@/pages/private/Championship';
import Coupons from '@/pages/private/Coupons';
import EventHome from '@/pages/private/EventHome';
import EventSettings from '@/pages/private/EventSettings';
import HelpCenter from '@/pages/private/Help';
import PrivateLeaderboard from '@/pages/private/Leaderboard';
import Participants from '@/pages/private/Participants';
import Result from '@/pages/private/Result';
import Schedule from '@/pages/private/Schedule';
import Subscription from '@/pages/private/Subscription';
import Ticket from '@/pages/private/Ticket';
import Workout from '@/pages/private/Workout';
import Access from '@/pages/public/Access';
import Impersonate from '@/pages/public/Impersonate';
import PublicLeaderboard from '@/pages/public/Leaderboard';
import Login from '@/pages/public/Login';
import PublicSchedule from '@/pages/public/Schedule';
import PublicWorkouts from '@/pages/public/Workout';
import { BrowserRouter, Navigate, Outlet, useRoutes } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';

function PrivateLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

function AppRoutes() {
  const { signed } = useAuth();

  const privateRoutes: RouteObject[] = signed
    ? [
        {
          element: <PrivateLayout />,
          children: [
            { path: '/', element: <Championship /> },
            { path: '/championships', element: <Championship /> },
            {
              path: '/championships/:id',
              element: <EventShell />,
              children: [
                { index: true, element: <EventHome /> },
                { path: 'leaderboards', element: <PrivateLeaderboard /> },
                { path: 'participants', element: <Participants /> },
                { path: 'categories', element: <Category /> },
                { path: 'tickets', element: <Ticket /> },
                { path: 'workouts', element: <Workout /> },
                { path: 'results', element: <Result /> },
                { path: 'subscriptions', element: <Subscription /> },
                { path: 'schedules', element: <Schedule /> },
                { path: 'coupons', element: <Coupons /> },
                { path: 'analytics', element: <Analytics /> },
                { path: 'settings', element: <EventSettings /> },
                { path: 'ajuda', element: <HelpCenter /> },
              ],
            },
          ],
        },
      ]
    : [
        { path: '/', element: <Navigate to="/login" replace /> },
        { path: '/championships', element: <Navigate to="/login" replace /> },
        { path: '/championships/:id/*', element: <Navigate to="/login" replace /> },
      ];

  return useRoutes([
    {
      path: '/login',
      element: signed ? <Navigate to="/championships" replace /> : <Login />,
    },
    { path: '/impersonate', element: <Impersonate /> },
    { path: '/access', element: <Access /> },
    {
      path: '/access/:code',
      element: <PublicLayout />,
      children: [
        { index: true, element: <Navigate to="leaderboards" replace /> },
        { path: 'leaderboards', element: <PublicLeaderboard /> },
        { path: 'schedules', element: <PublicSchedule /> },
        { path: 'workouts', element: <PublicWorkouts /> },
      ],
    },
    ...privateRoutes,
  ]);
}

const Routes = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default Routes;
