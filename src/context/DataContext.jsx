import React, { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage, genId } from '../utils/storage'
import {
  seedPatients, seedDoctors, seedAppointments, seedBeds, seedAdmissions,
  seedMedicines, seedMedicineTransactions, seedLabTests, seedLabBookings,
  seedBills, seedStaff,
} from '../data/seed'

const DataContext = createContext(null)

const COLLECTIONS = {
  patients: seedPatients,
  doctors: seedDoctors,
  appointments: seedAppointments,
  beds: seedBeds,
  admissions: seedAdmissions,
  medicines: seedMedicines,
  medicineTransactions: seedMedicineTransactions,
  labTests: seedLabTests,
  labBookings: seedLabBookings,
  bills: seedBills,
  staff: seedStaff,
}

const ID_PREFIX = {
  patients: 'P',
  doctors: 'D',
  appointments: 'A',
  beds: 'B',
  admissions: 'ADM',
  medicines: 'M',
  medicineTransactions: 'MT',
  labTests: 'LT',
  labBookings: 'LB',
  bills: 'BILL',
  staff: 'S',
}

export function DataProvider({ children }) {
  const [state, setState] = useState(() => {
    const init = {}
    Object.entries(COLLECTIONS).forEach(([key, seed]) => {
      init[key] = loadFromStorage(key, seed)
    })
    return init
  })

  useEffect(() => {
    Object.entries(state).forEach(([key, value]) => {
      saveToStorage(key, value)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  function addItem(collection, item, customId) {
    const id = customId || item.id || genId(ID_PREFIX[collection] || 'X')
    const newItem = { ...item, id }
    setState((prev) => ({ ...prev, [collection]: [newItem, ...prev[collection]] }))
    return newItem
  }

  function updateItem(collection, id, patch) {
    setState((prev) => ({
      ...prev,
      [collection]: prev[collection].map((it) => (it.id === id ? { ...it, ...patch } : it)),
    }))
  }

  function removeItem(collection, id) {
    setState((prev) => ({
      ...prev,
      [collection]: prev[collection].filter((it) => it.id !== id),
    }))
  }

  function getById(collection, id) {
    return state[collection]?.find((it) => it.id === id)
  }

  function resetAllData() {
    const fresh = {}
    Object.entries(COLLECTIONS).forEach(([key, seed]) => {
      fresh[key] = seed
    })
    setState(fresh)
  }

  const value = {
    ...state,
    addItem,
    updateItem,
    removeItem,
    getById,
    resetAllData,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
