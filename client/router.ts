import {createRouter, createWebHashHistory} from 'vue-router';
import store from './store';
import FreetsPage from './components/Freet/FreetsPage.vue';
import AccountPage from './components/Account/AccountPage.vue';
import HallOfFamePage from './components/HallOfFame/HallOfFamePage.vue';
import Game from './components/Games/Game.vue';
import ManageExampleFreets from './components/ExampleFreets/ManageExampleFreets.vue';
import ManageEnemies from './components/Enemies/ManageEnemies.vue';
import EditProfile from './components/Relationships/EditProfile.vue';
import LoginPage from './components/Login/LoginPage.vue';
import NotFound from './NotFound.vue';

const routes = [
  {path: '/', name: 'Home', component: FreetsPage},
  {path: '/account', name: 'Account', component: AccountPage},
  {path: '/games', name: 'Games', component: Game},
  {path: '/halloffame', name: 'Hall of Fame', component: HallOfFamePage},
  {path: '/manageEnemies', name: 'Manage Enemies', component: ManageEnemies},
  {path: '/manageExampleFreets', name: 'Manage Example Freets', component: ManageExampleFreets},
  {path: '/editProfile', name: 'Edit Profile', component: EditProfile},
  {path: '/login', name: 'Login', component: LoginPage},
  {path: '/:pathMatch(.*)*', name: 'Not Found', component: NotFound}
];

const router = createRouter({history: createWebHashHistory(), routes});

/**
 * Navigation guards to prevent user from accessing wrong pages.
 */
const protectedRoutes = new Set(['Account', 'Hall of Fame', 'Manage Example Freets', 'Edit Profile', 'Manage Enemies']);

router.beforeEach(to => {
  if (to.name === 'Login' && store.state.username) {
    return {name: 'Account'};
  }

  if (typeof to.name === 'string' && protectedRoutes.has(to.name) && !store.state.username) {
    return {name: 'Login'};
  }
});

export default router;
