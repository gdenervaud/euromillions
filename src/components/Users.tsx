import { Component, useCallback, type ReactNode } from "react";
import { createUseStyles } from "react-jss";
import { Scrollbars } from "react-custom-scrollbars-4";
import { useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import { api } from "../../convex/_generated/api";
import { Loader } from "./Loader";

type UsersListErrorData = {
  code?: string;
  message?: string;
};

function usersListErrorMessage(error: unknown): string {
  if (error instanceof ConvexError) {
    const data = error.data as UsersListErrorData;
    if (data.code === "UNAUTHENTICATED" || data.code === "FORBIDDEN") {
      return "Vous n'avez pas l'autorisation de consulter les utilisateurs.";
    }
  }
  return "Impossible de charger les utilisateurs.";
}

class UsersListErrorBoundary extends Component<
  { children: ReactNode },
  { error: unknown | null }
> {
  state = { error: null as unknown | null };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  render() {
    if (this.state.error !== null) {
      return <div>{usersListErrorMessage(this.state.error)}</div>;
    }
    return this.props.children;
  }
}

const useStyles = createUseStyles({
  container: {
    width: "100%",
    height: "100%"
  },
  users: {
    padding: "0 20px 20px 20px",
    "& > ul": {
      listStyleType: "none",
      margin: 0,
      padding: 0,
      "& > li": {
        display: "block",
        "& + li ": {
          marginTop: "20px"
        }
      }
    }
  },
  user: {
    position: "relative",
    width: "100% ",
    height: "100%",
    padding: "10px 5px",
    border: "1px solid #dee2e6",
    borderRadius: "4px",
    background: "linear-gradient( 0deg,#f8f8f8,#fff)",
    overflow: "hidden",
    "@media screen and (min-width:1024px)": {
      padding: "20px"
    }
  }
});

interface UserItem {
  _id: string;
  name: string;
  email?: string;
}

interface UserProps {
  user: UserItem;
  onSave: () => void;
  onDelete: () => void;
}

const User = ({ user, onSave, onDelete }: UserProps) => {
  const classes = useStyles();
  window.console.log(user, onSave, onDelete);
  return (
    <div className={classes.user}>
      <div>{user.name}</div>
      {user.email ? <div>{user.email}</div> : null}
    </div>
  );
};

const UsersList = () => {
  const usersData = useQuery(api.users.list);

  const onSaveUser = useCallback(() => {
  }, []);

  const onDeleteUser = useCallback(() => {
  }, []);

  if (usersData === undefined) {
    return <Loader text="Récupération des utilisateurs..." shadow={false} />;
  }

  return (
    <ul>
      {usersData.map((user) => (
        <li key={user._id}>
          <User
            user={user}
            onSave={onSaveUser}
            onDelete={onDeleteUser}
          />
        </li>
      ))}
    </ul>
  );
};

const Users = () => {
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <Scrollbars autoHide>
        <div className={classes.users}>
          <UsersListErrorBoundary>
            <UsersList />
          </UsersListErrorBoundary>
        </div>
      </Scrollbars>
    </div>
  );
};

export default Users;