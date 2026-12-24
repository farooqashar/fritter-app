<template>
  <section id="dropdown">
    <div class="centered">
      <OptionSelect
        :options="$store.state.exampleFreets" 
        :selected="$store.state.selectExampleFreet" 
        placeholder="Select an Item"
        @update-option="methodToRunOnSelect"
      />
      <router-link to="/manageExampleFreets" aria-label="Manage example freets">
        <font-awesome-icon icon="fa-solid fa-plus" />
      </router-link>
    </div>
  </section>
</template>

<script>
import OptionSelect from '@/components/common/OptionSelect.vue';

export default {

        components: {
            OptionSelect
        },
        data() {
          return {
            object: {
            name: "Select an Example Freet"
            }, 
          }
        },
         mounted() {
         this.getExampleFreets()
      },
        methods: {
        methodToRunOnSelect(payload) {
            this.$store.commit('updateSelectedExampleFreet', payload);
            this.getExampleFreets()
          },
        async getExampleFreets() {
            const url = this.$store.state.username ? `/api/exampleFreets?author=${this.$store.state.username}` : '/api/freets';
            try {
                const r = await fetch(url);
                const res = await r.json();
                if (res.error || res.length === 0) {
                    const options = {
                                method: "POST",
                                headers: {'Content-Type': 'application/json'},
                            };

                    options.body = JSON.stringify({ content: "Hello Fritter!" })
                    await fetch("/api/exampleFreets", options);
                
                    this.$store.commit('updateExampleFreets', []);
                } else {
                    if (res) {
                    const dropdownOptions = []
                    // eslint-disable-next-line no-unused-labels
                    for(const elt of res) {
                        dropdownOptions.push({name: elt.content})
                    }
                    this.$store.commit('updateExampleFreets', dropdownOptions);
                    }
                }

            } catch (e) {
            console.warn(e)
            }
        }
        }
    }
</script>