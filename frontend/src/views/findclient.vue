<!-- This view displays a list of clients. The user can search for clients, and click on a client to redirect to another component to view that client's information -->
<template>
  <main>
    <div>
      <!--Header-->
      <h1 class="font-bold text-4xl text-red-700 tracking-widest text-center mt-10">
        Find Client
      </h1>
    </div>
    <div class="px-10 pt-20">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        <!--Search Client By selection-->
        <h2 class="text-2xl font-bold">Search Client By</h2>
        <!-- Displays Client Name search field -->
        <div class="flex flex-col">
          <select
            class="rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            v-model="searchBy">
            <option value="Client Name">Client Name</option>
            <option value="Client Number">Client Number</option>
          </select>
        </div>
        <!--Input box for searching by Client First Name-->
        <div class="flex flex-col" v-if="searchBy === 'Client Name'">
          <label class="block">
            <input type="text"
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              v-model="firstName" v-on:keyup.enter="handleSubmitForm" placeholder="Enter first name" />
          </label>
        </div>
        <!--Input box for searching by Client Last Name-->
        <div class="flex flex-col" v-if="searchBy === 'Client Name'">
          <label class="block">
            <input type="text"
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              v-model="lastName" v-on:keyup.enter="handleSubmitForm" placeholder="Enter last name" />
          </label>
        </div>
        <!-- Displays Client Number search field -->
        <div class="flex flex-col" v-if="searchBy === 'Client Number'">
          <input
            class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            type="text" v-model="phoneNumber" v-on:keyup.enter="handleSubmitForm"
            placeholder="Enter Client Phone Number" />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        <div></div>
        <div></div>
        <!--Clear Search button-->
        <div class="mt-5 grid-cols-2">
          <button class="mr-10 border border-red-700 bg-white text-red-700 rounded" @click="loadData" type="submit">
            Clear Search
          </button>
          <!--Search Client button-->
          <button class="bg-red-700 text-white rounded" @click="handleSubmitForm" type="submit">
            Search Client
          </button>
        </div>
      </div>
    </div>

    <hr class="mt-10 mb-10" />
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
      <div class="ml-10">
        <h2 class="text-2xl font-bold">List of Clients</h2>
        <h3 class="italic">Click table row to view client details</h3>
      </div>
      <!--Table showing list of Clients-->
      <div class="flex flex-col col-span-2">
        <div v-if="isLoading" class="text-center py-8 font-semibold text-gray-600">Loading...</div>
        <div v-else-if="requestError" class="text-center py-8">
          <p class="font-semibold text-red-700">{{ requestError }}</p>
          <button class="mt-3 bg-red-700 text-white rounded px-4 py-2" @click="retry">
            Retry
          </button>
        </div>
        <div v-else-if="clients.length === 0" class="text-center py-8 text-gray-600">No results</div>
        <DataTable v-else :columns="columns" :rows="clients" @row-click="openClient"/>
      </div>
    </div>
  </main>
</template>


<script setup>
// Options API to Composition using script setup
// Import DataTable that is going to be created 
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getClients, searchClients } from '../api/api'
import DataTable from '../components/DataTable.vue'
import { useFindList } from '../composables/useFindList'


// useRouter() replaces this.$router and router.push
const router = useRouter()


// each data() becomes ref
//variable to store all clients and their information for the organization
// Parameters for search to occur
const searchBy = ref('')
const firstName = ref('')
const lastName = ref('')
const phoneNumber =  ref('')

const { rows: clients, isLoading, requestError, load, retry } = useFindList(
  getClients, searchClients
)

// F3 task: Defining columns for the DataTable.
const columns = [
  { label: 'Name', field: 'firstName', render: (client) =>  `${client.firstName} ${client.lastName}` },
  { label: 'Phone Number', field: 'phoneNumber.primary' },
  { label: 'City', field: 'address.city' }
]

// opens the details page for the client clicked on
function openClient(client) {
  router.push( { name: 'clientdetails', params: { id: client._id } })
}

function loadData() {
  searchBy.value = ''
  firstName.value = ''
  lastName.value = ''
  phoneNumber.value = ''
  return load()
}

function handleSubmitForm() {
  if (searchBy.value === 'Client Name' && (firstName.value || lastName.value)) {
    return load({ searchBy: 'name', firstName: firstName.value, lastName: lastName.value })
  }
  if (searchBy.value === 'Client Number' && (phoneNumber.value)) {
    return load({ searchBy: 'number', phoneNumber: phoneNumber.value })
  }
}

onMounted(loadData)
</script>
