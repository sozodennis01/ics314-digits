<img src="doc/landing-page.png">

digits is a Next.js 16 application for managing a personal contacts list. It illustrates:

- A standard directory layout using 'src/' as recommended in the [Next.js Project Structure](https://nextjs.org/docs/getting-started/project-structure) guide.
- [Bootstrap 5 React](https://react-bootstrap.github.io/) for user interface.
- [React Hook Form](https://www.react-hook-form.com/) for form development.
- Authorization, authentication, and registration using [NextAuth.js](https://next-auth.js.org/).
- A multi-table Prisma data model (Contacts and Notes, linked by a foreign key) with per-user data ownership.
- Initialization of users and data from a settings file.
- Alerts regarding success or failure of DB updates using [Sweet Alert](https://sweetalert.js.org/).
- Quality assurance using [ESLint](http://eslint.org) with packages to partially enforce the [Next.js ESLint rules](https://nextjs.org/docs/app/building-your-application/configuring/eslint).

To keep this codebase simple and small, some important capabilities are intentionally excluded:

- Security hardening
- Deployment automation

## Installation

First, [install PostgreSQL](https://www.postgresql.org/download/). Then create a database for your application.

```
$ createdb digits
```

Second, clone this repository and cd into it.

Third, install third party libraries with:

```
$ npm install
```

Fourth, create a `.env` file from the `sample.env`. Edit the line `DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"` to match your setup. Replace `mydb` with `digits` (the database you created in step one), and replace `johndoe:randompassword` with a username and password for that database.

See the Prisma docs [Connect your database](https://www.prisma.io/docs/prisma-orm/add-to-existing-project/postgresql#3-connect-your-database).

Then run the Prisma migrations to set up the PostgreSQL tables:

```
$ npx prisma migrate dev
```

Create the Prisma Client by running:

```
$ npx prisma generate
```

Then seed the database with the `/config/settings.development.json` data using `npm run seed`.

```
$ npm run seed

> nextjs-application-template-s26@0.1.0 seed
> npx tsx src/seed.ts

Seeding the database
  Creating user: admin@foo.com with role: ADMIN
  Creating user: john@foo.com with role: USER
  Creating contact: Philip Johnson
  Creating contact: Henri Casanova
  Creating contact: Kim Binsted
$
```

## Running the system

Once the libraries are installed and the database seeded, run the application with:

```
$ npm run dev

> nextjs-application-template-s26@0.1.0 dev
> next dev

▲ Next.js 16.1.6 (Turbopack)
- Local:         http://localhost:3000
- Environments: .env

✓ Starting...
✓ Ready in 821ms
```

### Viewing the running app

If all goes well, the application will appear at [http://localhost:3000](http://localhost:3000). You can login using the credentials in [settings.development.json](config/settings.development.json), or else register a new account.

### ESLint

You can verify that the code obeys the coding standards by running ESLint over the code in the src/ directory with:

```
$ npm run lint
```

### Building the App

To build the application for production deployment:

```bash
$ npm run build
```

This compiles the Next.js application and outputs the production build to the `.next/` directory. After building, start the production server with:

```bash
$ npm start
```

Make sure your environment variables and database are properly configured before building for production.

### Testing

This project uses [Playwright](https://playwright.dev/) for end-to-end and authentication testing. Tests are located in the `tests/` directory and cover user flows, authentication, and admin features.

To run all tests:

```
$ npx playwright test
```

To run tests for a specific file:

```
$ npx playwright test tests/john-pages.spec.ts
```

To view tests in headed mode (see the browser UI):

```
$ npx playwright test --headed
```

## Walkthrough

The following sections describe the major features of the application.

### Directory structure

The top-level directory structure is:

```
.github/  # holds the GitHub Continuous Integration action and Issue template.

config/   # holds configuration files, such as settings.development.json

doc/      # holds developer documentation, screenshots, etc.

prisma/   # holds the Prisma ORM schema and seed.ts files.

public/   # holds the public images.

src/      # holds the application files.

tests/    # holds the Playwright acceptance tests.
```

The src/ directory has this structure:

```
app/
  add/                            # The add route
    page.tsx                        # The Add Contact page

  admin/
    page.tsx                        # The Admin page (all contacts, all users)

  api/auth/[...nextauth]/
    route.ts                        # The NextAuth configuration

  auth/
    change-password/
      page.tsx                       # The Change Password page
    signin/
      page.tsx                       # The Sign In page
    signout/
      page.tsx                       # The Sign Out page
    signup/
      page.tsx                       # The Sign Up / Register page

  edit/[id]/
    page.tsx                        # The Edit Contact page

  list/
    page.tsx                        # The List Contacts page

  not-authorized/
    page.tsx                        # The Not Authorized page

  layout.tsx                      # The layout of the application
  page.tsx                        # The Landing page
  providers.tsx                   # Session providers.

components/
  AddContactForm.tsx              # The React Hook Form for adding a contact.
  AddNoteForm.tsx                 # The React Hook Form for adding a note to a contact.
  ContactCard.tsx                 # A single contact card, with its notes and add-note form.
  ContactCardAdmin.tsx            # A single contact card for the admin page (shows the owner).
  EditContactForm.tsx             # The Edit Contact form.
  Footer.tsx                      # The application footer.
  LoadingSpinner.tsx              # Indicates working.
  Navbar.tsx                      # The application navbar.
  NoteItem.tsx                    # A single note, rendered inside a ContactCard.

lib/
  dbActions.ts                    # Functions to manipulate the Postgres database.
  page-protection.ts              # Functions to check for logged in users and their roles.
  prisma.ts                       # Singleton Prisma client.
  validationSchemas.ts            # Yup schemas for validating forms.
```

### Application functionality

The application implements a CRUD contact manager. A Contact has a firstName, lastName, address (String), image (a URL), a description, and an owner. Each Contact can have any number of Notes attached to it; a Note has a note (String), a createdAt timestamp, and (denormalized for query efficiency) its own owner.

By default, each user only sees the Contacts (and Notes) that they created. However, the settings file enables you to define default accounts. If you define a user with the role "admin", that user gets access to a special page which lists all of the Contacts (and their owners) created by all users.

#### Landing page

When you retrieve the app at http://localhost:3000, this is what should be displayed:

<img src="doc/landing-page.png">

The next step is to use the Login menu to either Login to an existing account or register a new account.

#### Login page

Clicking on the Login link, then on the Sign In menu item displays this page:

<img src="doc/signin-page.png">

#### Register page

Alternatively, clicking on the Login link, then on the Sign Up menu item displays this page:

<img src="doc/register-page.png">

#### Landing (after Login) page, non-Admin user

Once you log in (either to an existing account or by creating a new one), the navbar changes as follows:

<img src="doc/landing-after-login-page.png">

You can now add new Contacts, and list the Contacts you have created. Note you cannot see any Contacts created by other users.

#### Add Contact page

After logging in, here is the page that allows you to add a new Contact:

<img src="doc/add-contact-page.png">

#### List Contacts page

After logging in, here is the page that lists all the Contacts you have created. Each card also shows that contact's Notes, and a form for adding a new one:

<img src="doc/list-contacts-page.png">

You click the "Edit" link to go to the Edit Contact page, shown next.

#### Edit Contact page

After clicking on the "Edit" link associated with a contact, this page displays that allows you to change and save it:

<img src="doc/edit-contact-page.png">

#### Landing (after Login), Admin user

You can define an "admin" user in the settings.json file. This user, after logging in, gets a special entry in the navbar:

<img src="doc/admin-landing-page.png">

#### Admin page (list all users' contacts)

To provide a simple example of a "super power" for Admin users, the Admin page lists all of the Contacts (and their Notes and owners) created by all users, along with a table of all registered users:

<img src="doc/admin-list-contacts-page.png">

Note that non-admin users cannot get to this page, even if they type in the URL by hand.

### Tables

The application implements three tables: "Contact", "Note", and "User".

Each Contact row has the following columns: id, firstName, lastName, address, image, description, and owner.

Each Note row has the following columns: id, contactId (a foreign key referencing Contact), note, owner, and createdAt.

The User table has the following columns: id, email, password (hashed using bcrypt), role.

The Contact, Note, and User models are defined in [prisma/schema.prisma](prisma/schema.prisma).

The tables are initialized in [prisma/seed.ts](prisma/seed.ts) using the command `npx prisma db seed`.

### CSS

The application uses the [React implementation of Bootstrap 5](https://react-bootstrap.github.io/). You can adjust the theme by editing the `src/app/globals.css` file. To change the theme, override the Bootstrap 5 CSS variables.

### Routing

For display and navigation among its pages, the application uses [Next.js App Router](https://nextjs.org/docs/app/building-your-application/routing). Routing is defined by the directory structure.

### Authentication

For authentication, the application uses the NextAuth package.

When the database is seeded, a settings file (such as [config/settings.development.json](config/settings.development.json)) is used to create users and contacts in the PostgreSQL database, leading to default accounts being created.

The application allows users to register and create new accounts at any time.

### Authorization

Only logged in users can manipulate Contacts and Notes, and each user can only see and edit the Contacts (and attached Notes) that they own. Admin users can additionally view (but not edit) every user's Contacts on the Admin page.

### Configuration

The [config](config) directory is intended to hold settings files. The repository contains one file: [config/settings.development.json](config/settings.development.json).

The [.gitignore](.gitignore) file prevents a file named settings.production.json from being committed to the repository. So, if you are deploying the application, you can put settings in a file named settings.production.json and it will not be committed.

### Quality Assurance

#### ESLint

The application includes a [.eslintrc.json](.eslintrc.json) file to define the coding style adhered to in this application. ESLint should run without generating any errors.

#### Playwright End-to-End Testing

This project uses [Playwright](https://playwright.dev/) for end-to-end and authentication testing. Playwright tests are located in the `tests/` directory and cover user flows, authentication, and admin features.

**How to run Playwright tests:**

- To run all tests: `npx playwright test`
- To run tests for a specific file: `npx playwright test tests/john-pages.spec.ts`
- To view tests in headed mode: `npx playwright test --headed`

For more information, see the [Playwright documentation](https://playwright.dev/).

#### Continuous Integration (CI)

Continuous Integration is implemented using GitHub Actions. The workflow is defined in `.github/workflows/ci.yml` and runs automatically on every push or pull request to the `main` or `master` branches.

The CI workflow checks out the code, installs dependencies and Playwright browsers, generates the Prisma client, runs database migrations, seeds the test database, runs ESLint, builds the Next.js application, and runs the Playwright end-to-end tests.

For details, see the [`ci.yml` workflow file](.github/workflows/ci.yml).
