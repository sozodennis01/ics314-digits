[![ci](https://github.com/sozodennis01/ics314-digits/actions/workflows/ci.yml/badge.svg)](https://github.com/sozodennis01/ics314-digits/actions/workflows/ci.yml)

For details, please see https://sozodennis01.github.io/ics314-digits/.

## Installation

1. **Install PostgreSQL** and create a database for your app:
	```bash
	createdb digits
	```

2. **Clone this repository.**

3. **Install dependencies:**
	```bash
	npm install
	```

4. **Create your .env file:**
	- Copy `sample.env` to `.env` and update the `DATABASE_URL` to match your PostgreSQL setup.

5. **Run database migrations:**
	```bash
	npx prisma migrate dev
	```

6. **Generate Prisma client:**
	```bash
	npx prisma generate
	```

7. **Seed the database:**
	```bash
	npm run seed
	```

8. **Start the development server:**
	```bash
	npm run dev
	```

The app will be available at [http://localhost:3000](http://localhost:3000).

See the [project documentation](https://sozodennis01.github.io/ics314-digits/) for more details and walkthroughs.
