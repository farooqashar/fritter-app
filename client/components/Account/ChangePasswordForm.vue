<!-- Form for changing password (block style) -->

<script>
import BlockForm from '@/components/common/BlockForm.vue';

export default {
  name: 'ChangePasswordForm',
  mixins: [BlockForm],
  data() {
    return {
      url: '/api/users',
      method: 'PUT',
      hasBody: true,
      fields: [
        {id: 'password', label: '', value: '', placeholder: "Enter a new password"}
      ],
      title: 'Change password',
      callback: () => {
        const message = 'Successfully changed password!';
        this.alerts[message] = 'success';
        setTimeout(() => delete this.alerts[message], 3000);
      }
    };
  }
};
</script>
