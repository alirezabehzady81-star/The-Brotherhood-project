

import SuggestedPosts from "./suggestedPosts";
import Podcasts from "./Podcasts";
import Courses from "./Courses";





export default function Sidebar() {

  return (
    <aside className="flex flex-col gap-6">
 
<SuggestedPosts/>

<Podcasts/>

<Courses/>

    </aside>
  );
}

