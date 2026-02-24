import { useHistory, useLocation, useRouteMatch } from "react-router-dom";

export const withRouter = (Component) => {
  const Wrapper = (props) => {
    const history = useHistory();
    const location = useLocation();
    const match = useRouteMatch();

    return (
      <Component
        {...props}
        history={history}
        location={location}
        match={match}
      />
    );
  };

  return Wrapper;
};
