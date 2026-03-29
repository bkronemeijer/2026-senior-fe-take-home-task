# NOTES

## General approach

I have followed the make it work > make it right > make it fast approach, and worked from a mobile first perspective.
As validation and accessibility are the main things I want to show off in this exercise, I asked Claude to help me to scaffold the components. I am opinionated about reusability of components, so I wrote clear instructions.
Then, I went through the output and validated what it had done, based on the following criteria:

- do we use semantic HTML? I think it's important to not just paste divs everywhere, HTML serves a very handy purpose in making the web accessible and it would be a shame not to use it.
- do we create reusable components where possible? given the time constraints I don't want to spend too much time thinking about the file structure, this is usually something I do in collaboration with others anyway, as it impacts every dev. However, I do want to show you that I care about making components reusable.

After creating this structure, I worked on the validation, where I created a simple Zod schema that I used in a function that validates the output. The Zod schema also serves as input for the type `TravellerFormData` so that there is only one source of truth.

The next step was to check accessibility. I already made sure the semantic html was in place in the first step, but I also needed correct aria labels.

Finally, I wanted to do something more with the server mock.

#### Another note on our friend Claude

I think Claude was great for scaffolding the app so that I can focus on a11y and validation, and in general for performing repetitive tasks, writing docs, tests and the planning mode is pretty impressive as well. I do want to state that I don't want to use it to help me write these notes to give you actual insight in the way I think, so just for you to know: this is all me.

## Choices I made

I have made some technical decisions that i'd like to explain:

### Accessibility

- I used semantic html as a foundation.
- For the form I built a `FormField` that automatically builds `aria-describedby` based on the hint and error ids.
- Error messages have `role='alert'` so that screenreaders announce them immediately.
- When validation fails in the form, focus is moved to the first invalid field.

### State management

I could have used url parameters, but that would let users manually navigate to `?step=3`. Since these steps don't need to be shareable, I used Zustand to make sure that users are directed where they need to be directed.The `persist` middleware makes sure the state survives in localStorage as well.

### Forms and validation

I chose a standalone Zod approach without the use of React Hook Forms. I thought about it, but then decided that for the 6 fields I need in the form RHF would add more weight than it would solve. That being said, I may well make a different choice if I see a design that justifies this. Writing form state manually with useState keeps the flow explicit and readable, and Zod still gives us a typed schema so we can show clean feedback on error.

Furthermore, I validate on submit and not on change. One thing I don't like as a user is when i'm punished with an error message before I even finished typing.

### Server mocking

I created a small object with three trips, so that if the url is changed to `http://localhost:3000/booking?tripId=[TRIP_ID]` it would fetch the corresponding trip details. The page defaults to `ki-002` so if no `tripId` is given, you can still visit /booking directly without a valid id. In a more mature version, a user would choose a trip in step 1 that would append this trip id to the url parameters, so step 2 would know what information to look up. In a production situation, I would implement a decent empty state that informs the user of what's going on and lets them take action.

## What I would do if I had all the time in the world

- Motion! I am a fan, I think it really elevates the overall look and feel of a website and makes the experience feel smoother. I read a research article where they showed users two versions of the same page: one with a faster loading time, and one with a slower loading time but with motion, and users perceived the second one as being more performant.
- Tests. I would start with unit testing the logic that we have in the Zod validation schema and the zustand store with jest. Then, I would add end2end tests with cypress to test the full flow.
- I would add the components I made to StoryBook.
- It would have to integrate with the overall website, by which I mean styling and internationalisation
- Trip data would of course come from an actual API
- File structure: I kept it flat for now. In a real codebase I would separate generic UI and domain specific components, and give component their own folder to colocate `.stories.tsx` files, tests and helper functions. In production I would move data fetching logic outside of `booking.tsx` and into a dedicated query layer, so that the page file is only responsible for the rendering of that page.
