import { list } from '@keystone-6/core'
import { text, password } from '@keystone-6/core/fields'

function isSignedIn({ session }: { session: any }) {
  return !!session?.data
}

export const User = list({
  access: {
    operation: {
      // Allow the query operation; filter below limits what's visible per session
      query: () => true,
      create: isSignedIn,
      update: isSignedIn,
      delete: isSignedIn,
    },
    filter: {
      // Unauthenticated: return nothing (not an error). The /init page needs
      // to see usersCount = 0 to know it should show the first-user form.
      query: ({ session }: { session: any }) => (session?.data ? true : { id: { in: [] } }),
    },
  },
  fields: {
    name: text({ validation: { isRequired: true } }),
    email: text({
      validation: { isRequired: true },
      isIndexed: 'unique',
    }),
    password: password({ validation: { isRequired: true } }),
  },
  ui: {
    listView: { initialColumns: ['name', 'email'] },
  },
})
