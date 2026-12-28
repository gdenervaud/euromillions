import { useCallback } from "react";
import { createUseStyles } from "react-jss";
import { Scrollbars } from "react-custom-scrollbars-4";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Loader } from "./Loader";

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

const Users = () => {
  const classes = useStyles();
  const usersData = useQuery(api.users.list);

  const onSaveUser = useCallback(() => {
  }, []);

  const onDeleteUser = useCallback(() => {
  }, []);

  const isLoading = usersData === undefined;

  return (
    <div className={classes.container}>
      <Scrollbars autoHide>
        <div className={classes.users}>
          {isLoading ? (
            <Loader text="Récupération des utilisateurs..." shadow={false} />
          ) : (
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
          )}
        </div>
      </Scrollbars>
    </div>
  );
};

export default Users;