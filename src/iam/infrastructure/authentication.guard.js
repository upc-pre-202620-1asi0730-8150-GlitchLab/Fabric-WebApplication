import useIamStore from "../application/iam.store.js";
import {homeRouteNameFor} from "../../identity-access/presentation/role-options.js";

export const authenticationGuard = (to) => {
    const store = useIamStore();
    if (to.meta.public) return true;
    if (to.meta.guestOnly) {
        return store.isSignedIn ? { name: homeRouteNameFor(store.currentRole) } : true;
    }
    return store.isSignedIn ? true : { name: 'iam-sign-in' };
}
