
import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../../Auth/AuthContext";
import Api from "../../Api/Api";

const TeacherRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    const [dbUser, setDbUser] = useState(null);
    const [roleLoading, setRoleLoading] = useState(true);

    useEffect(() => {
        if (user?.email) {
            Api.get(`/getuser/${user.email}`)
                .then(res => {
                    setDbUser(res.data);
                })
                .catch(err => {
                    console.log(err);
                    setDbUser(null);
                })
                .finally(() => {
                    setRoleLoading(false);
                });
        } else if (!loading) {
            setRoleLoading(false);
        }
    }, [user, loading]);

    if (loading || roleLoading) {
        return <span>Loading...</span>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (dbUser?.role !== "teacher") {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default TeacherRoute;
