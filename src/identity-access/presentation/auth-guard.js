import {useSessionStore} from "../application/session.store.js";
import {USER_ROLES} from "../domain/model/user-role.js";
import {homeRouteNameFor} from "./role-options.js";

const DEFAULT_REQUIRED_ROLE = USER_ROLES.PRODUCTION_SUPERVISOR;

export const authGuard = (to) => {
    const session = useSessionStore();

    if (to.meta.public || to.meta.guestOnly || !session.isAuthenticated) return true;

    const requiredRole = to.meta.role ?? DEFAULT_REQUIRED_ROLE;
    return session.role === requiredRole ? true : {name: homeRouteNameFor(session.role)};
};

export const withRole = (role, routes) =>
    routes.map((route) => ({...route, meta: {...route.meta, role}}));
