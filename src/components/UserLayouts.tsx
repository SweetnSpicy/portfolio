import { useParams, useLocation, useNavigate, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useUser } from '../contexts/UserContext';
import UserHome from './UserHome';
import Art from '../pages/Art/Art';
import SplashHandoff from './SplashHandoff';
import fred from '../data/fred';
import caully from '../data/caully';

function UserLayout() {
  const { userId } = useParams();
  const { setUserName } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  // captured once on mount so clearing the router state below doesn't
  // immediately unmount the handoff animation
  const [showHandoff] = useState(() => Boolean((location.state as { fromSplash?: boolean } | null)?.fromSplash));

  useEffect(() => {
    setUserName(userId ?? '');
  }, [userId, setUserName]);

  useEffect(() => {
    if (showHandoff) {
      navigate(location.pathname, { replace: true, state: null });
    }
    // only clear once, right after mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      {showHandoff && <SplashHandoff user={userId === 'caully' ? 'caully' : 'fred'} />}
      <Routes>
        <Route index element={<UserHome data={userId === 'caully' ? caully : fred} />} />
        <Route
          path="art"
          element={userId === 'caully' ? <Art data={caully} /> : <Navigate to={`/${userId}`} replace />}
        />
      </Routes>
    </div>
  );
}

export default UserLayout;
