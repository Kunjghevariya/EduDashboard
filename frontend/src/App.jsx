import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { loadProfile } from "./features/auth/authSlice";
import { fetchAnalyticsOverview } from "./features/analytics/analyticsSlice";

const App = () => {
  const dispatch = useDispatch();
  const {
    token,
    user,
    isBootstrapping,
  } = useSelector((state) => state.auth);
  const {
    overview,
    isOverviewLoading,
  } = useSelector((state) => state.analytics);

  useEffect(() => {
    if (token && !user && isBootstrapping) {
      dispatch(loadProfile());
    }
  }, [
    dispatch,
    isBootstrapping,
    token,
    user,
  ]);

  useEffect(() => {
    if (
      token &&
      user &&
      !overview &&
      !isOverviewLoading
    ) {
      dispatch(fetchAnalyticsOverview());
    }
  }, [
    dispatch,
    isOverviewLoading,
    overview,
    token,
    user,
  ]);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--surface-strong)",
            color: "var(--text)",
            border: "1px solid var(--border)",
          },
        }}
      />
      <AppRoutes />
    </>
  );
};

export default App;
