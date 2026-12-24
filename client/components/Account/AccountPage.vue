<!-- Page for account settings and management -->
<!-- User should be authenticated in order to see this page -->

<template>
  <main>
    <section>
      <header>
        <h2>Account Settings For @{{ $store.state.username }} (ID: {{ $store.state.userId }})</h2>
        <p class="centered">{{ $store.state.bio ? $store.state.bio : " " }}</p>
        <div class="top">
          <router-link
            to="/editProfile"
            class="button-link"
          >
            Edit Profile
          </router-link>
          <br>
          <router-link
            to="/manageEnemies"
            class="button-link"
          >
            Manage Enemies
          </router-link>
        </div>
        <br>
        <br>
        <div class="centered">
          <CredComponent />
          <FlipCard title="Relationship Status">
            <template #back>{{ $store.state.curRelationshipStatus || 'Not set' }}</template>
          </FlipCard>
          <FlipCard title="Best Friends">
            <template #back>{{ $store.state.bff[0] || 'None' }}</template>
          </FlipCard>
          <FlipCard title="Enemies">
            <template #back>{{ $store.state.enemies[0] || 'None' }}</template>
          </FlipCard>
        </div>
      </header>
      <ChangeUsernameForm />
      <ChangePasswordForm />
      <ChangeBio />
    </section>
    <section>
      <header>
        <h2>Account Management</h2>
      </header>
      <LogoutForm />
      <DeleteAccountForm />
    </section>
    <DecorativeParticles snow />
  </main>
</template>

<script>
import ChangeUsernameForm from '@/components/Account/ChangeUsernameForm.vue';
import ChangePasswordForm from '@/components/Account/ChangePasswordForm.vue';
import DeleteAccountForm from '@/components/Account/DeleteAccountForm.vue';
import ChangeBio from '@/components/Account/ChangeBio.vue';
import LogoutForm from '@/components/Account/LogoutForm.vue';
import CredComponent from '@/components/CredibilityCredits.vue/CredComponent.vue';
import FlipCard from '@/components/common/FlipCard.vue';
import DecorativeParticles from '@/components/common/DecorativeParticles.vue';



export default {
  name: 'AccountPage',
  components: {
    ChangeUsernameForm,
    ChangePasswordForm,
    DeleteAccountForm,
    LogoutForm,
    CredComponent,
    FlipCard,
    ChangeBio,
    DecorativeParticles
    }
};
</script>

<style scoped>

 .top {   
    display: flex;
    flex-direction: row;
    justify-content: center;
    column-gap: 50px;
    align: center;
    align-content: center;
}
</style>