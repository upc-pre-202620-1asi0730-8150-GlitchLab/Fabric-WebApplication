import {IamApi} from "../infrastructure/iam-api.js";
import {defineStore} from "pinia";
import {computed, ref} from "vue";
import {SignInAssembler} from "../infrastructure/sign-in.assembler.js";
import {UserAssembler} from "../infrastructure/user.assembler.js";
import {SignUpAssembler} from "../infrastructure/sign-up.assembler.js";
import {useSessionStore} from "../../identity-access/application/session.store.js";
import {homeRouteNameFor} from "../../identity-access/presentation/role-options.js";

const iamApi = new IamApi();

const useIamStore = defineStore('iam', () => {
    const session = useSessionStore();
    const users = ref([]);
    const errors = ref([]);
    const usersLoaded = ref(false);
    const isSignedIn = ref(!!localStorage.getItem('token'));
    const currentUsername = ref(localStorage.getItem('username'));
    const currentUserId = ref(Number(localStorage.getItem('userId')) || 0);
    const currentRole = ref(localStorage.getItem('role'));
    const currentToken = computed(() => isSignedIn.value ? localStorage.getItem('token') : null);

    function startSession(user, token) {
        session.signIn(user.role);
        currentUsername.value = user.username;
        currentUserId.value = user.id;
        currentRole.value = user.role;
        localStorage.setItem('token', token);
        localStorage.setItem('username', user.username);
        localStorage.setItem('userId', String(user.id));
        localStorage.setItem('role', user.role);
        isSignedIn.value = true;
    }

    function clearSession() {
        session.signOut();
        currentUsername.value = null;
        currentUserId.value = 0;
        currentRole.value = null;
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('userId');
        localStorage.removeItem('role');
        isSignedIn.value = false;
    }

    if (isSignedIn.value) {
        try {
            session.signIn(currentRole.value);
        } catch (error) {
            clearSession();
        }
    }

    function signIn(signInCommand, router) {
        iamApi.signIn(signInCommand)
            .then(response => {
                let signInResource = SignInAssembler.toResourceFromResponse(response);
                if (signInResource) {
                    let currentUser = UserAssembler.toEntityFromResource(signInResource);
                    startSession(currentUser, signInResource.token);
                    errors.value = [];
                    router.push({name: homeRouteNameFor(currentUser.role)});
                } else {
                    clearSession();
                    errors.value.push(new Error('Sign-in failed'));
                    router.push({name: 'iam-sign-in'});
                }
            })
            .catch(error => {
                clearSession();
                errors.value.push(error);
                router.push({name: 'iam-sign-in'});
            });
    }

    function signUp(signUpCommand, router) {
        iamApi.signUp(signUpCommand)
            .then(response => {
                let signUpResource = SignUpAssembler.toResourceFromResponse(response);
                if (signUpResource) {
                    errors.value = [];
                    router.push({name: 'iam-sign-in'});
                } else {
                    errors.value.push(new Error('Sign-up failed'));
                    router.push({name: 'iam-sign-up'});
                }
            })
            .catch(error => {
                errors.value.push(error);
                router.push({name: 'iam-sign-up'});
            });
    }

    function signOut() {
        clearSession();
        errors.value = [];
    }

    function fetchUsers() {
        iamApi.getUsers().then(response => {
            users.value = UserAssembler.toEntitiesFromResponse(response);
            usersLoaded.value = true;
            errors.value = [];
        }).catch(error => {
            console.error('Error fetching users:', error);
            errors.value.push(error);
        });
    }

    return {
        users,
        errors,
        usersLoaded,
        currentUsername,
        currentUserId,
        currentRole,
        currentToken,
        isSignedIn,
        signIn,
        signUp,
        signOut,
        fetchUsers
    };
});

export default useIamStore;
