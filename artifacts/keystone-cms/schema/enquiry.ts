import { list } from '@keystone-6/core'
import { text, timestamp, checkbox } from '@keystone-6/core/fields'

function isSignedIn({ session }: { session: any }) {
  return !!session?.data
}

/** Every contact form enquiry, saved even when the email to the team fails. Admins only. */
export const Enquiry = list({
  access: {
    operation: { query: isSignedIn, create: isSignedIn, update: isSignedIn, delete: isSignedIn },
  },
  ui: {
    labelField: 'name',
    listView: { initialColumns: ['receivedAt', 'name', 'email', 'service', 'emailed'], initialSort: { field: 'receivedAt', direction: 'DESC' } },
  },
  fields: {
    receivedAt: timestamp({ defaultValue: { kind: 'now' } }),
    name: text({ validation: { isRequired: true } }),
    email: text({ validation: { isRequired: true } }),
    company: text(),
    phone: text(),
    service: text(),
    message: text({ ui: { displayMode: 'textarea' } }),
    emailed: checkbox({ label: 'Email to the team went through', defaultValue: false }),
  },
})
