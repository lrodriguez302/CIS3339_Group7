<!-- This view displays a list of events. Users can search for events, and click on an event to be redirected to another component to view that event's details -->
<template>
  <main>
    <div>
      <!--Header-->
      <h1 class="font-bold text-4xl text-red-700 tracking-widest text-center mt-10">
        List of Events
      </h1>
    </div>
    <div class="px-10 pt-20">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        <h2 class="text-2xl font-bold">Search Event By</h2>
        <!-- Displays Event Name or Event Date selection -->
        <div class="flex flex-col">
          <select
            class="rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            v-model="searchBy">
            <option value="Event Name">Event Name</option>
            <option value="Event Date">Event Date</option>
          </select>
        </div>
        <!--Displays event name search field-->
        <div class="flex flex-col" v-if="searchBy === 'Event Name'">
          <label class="block">
            <input type="text"
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              v-model="name" v-on:keyup.enter="handleSubmitForm" placeholder="Enter event name" />
          </label>
        </div>
        <!-- Displays event date search field -->
        <div class="flex flex-col" v-if="searchBy === 'Event Date'">
          <input
            class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            type="date" v-model="eventDate" v-on:keyup.enter="handleSubmitForm" />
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
          <!--Search Event button-->
          <button class="bg-red-700 text-white rounded" @click="handleSubmitForm" type="submit">
            Search Event
          </button>
        </div>
      </div>
    </div>

    <hr class="mt-10 mb-10" />
    <!-- Display Found Data -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
      <!--Table showing List of Events-->
      <div class="ml-10">
        <h2 class="text-2xl font-bold">List of Events</h2>
        <h3 class="italic">Click table row to view event details</h3>
      </div>
      <div class="flex flex-col col-span-2">
        <div v-if="isLoading" class="text-center py-8 font-semibold text-gray-600">Loading...</div>
        <div v-else-if="requestError" class="text-center py-8">
          <p class="font-semibold text-red-700">{{ requestError }}</p>
          <button class="mt-3 bg-red-700 text-white rounded px-4 py-2" @click="retry">
            Retry
          </button>
        </div>
        <div v-else-if="events.length === 0" class="text-center py-8 text-gray-600">No results</div>
        <DataTable v-else :columns="columns" :rows="events" @row-click="openEvent" />
      </div>
    </div>
  </main>
</template>


<!--Options API to Composition API using script -->
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getEvents, searchEvents } from '../api/api'
import DataTable from '../components/DataTable.vue'
import { useFindList } from '../composables/useFindList'


// Formats an ISO date (e.g. "2026-03-15T00:00:00.000Z") as MM/DD/YYYY
function formatDate(date) {
  const isoDate = new Date(date)
  const year = isoDate.getUTCFullYear()
  const month = String(isoDate.getUTCMonth() + 1).padStart(2, '0')
  const day = String(isoDate.getUTCDate()).padStart(2, '0')
  return `${month}/${day}/${year}`
}

 

// useRouter() replaces the global router
const router = useRouter()


// each data() becomes ref

//variable to hold all events for the organization
// Parameters for search to occur
const searchBy = ref(null)
const name = ref(null)
const eventDate = ref(null)

const { rows: events, isLoading, requestError, load, retry } = useFindList(
  getEvents, searchEvents
)

// Deletion of hoverId, will be used in DataTable.vue


// F3: Creating columns for the DataTable
const columns = [
  { label: 'Event Name', field: 'name' },
  { label: 'Event Date', field: 'date', render: (event) => formatDate(event.date) },
  { label: 'Event Address', field: 'address.line1' }
]

// Opens the detailed page for clicked events
function openEvent(event) {
  router.push ({ name: 'eventdetails', params: {id: event._id} })
}

function loadData() {
  searchBy.value = ''
  name.value = ''
  eventDate.value = ''
  return load()
}

function handleSubmitForm() {
  if (searchBy.value === 'Event Name' && (name.value)) {
    return load({ searchBy: 'name', name: name.value })
  }
  if (searchBy.value === 'Event Date' && (eventDate.value)) {
    return load({ searchBy: 'date', eventDate: eventDate.value })
  }
}

onMounted(loadData)
</script>
