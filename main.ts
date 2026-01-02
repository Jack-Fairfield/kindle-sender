import fs from "fs";
import { Welcome } from "./types";

const main = async () => {
  const res = await fetch("https://oceanofpdf.com/wp-admin/admin-ajax.php", {
    headers: {
      accept: "*/*",
      "accept-language": "en-US,en;q=0.9",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      priority: "u=1, i",
      "sec-ch-ua":
        '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
      "sec-ch-ua-arch": '"arm"',
      "sec-ch-ua-bitness": '"64"',
      "sec-ch-ua-full-version": '"143.0.7499.170"',
      "sec-ch-ua-full-version-list":
        '"Google Chrome";v="143.0.7499.170", "Chromium";v="143.0.7499.170", "Not A(Brand";v="24.0.0.0"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-model": '""',
      "sec-ch-ua-platform": '"macOS"',
      "sec-ch-ua-platform-version": '"14.7.6"',
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-origin",
      "x-requested-with": "XMLHttpRequest",
    },
    referrer: "https://oceanofpdf.com/",
    body: "action=ajaxy_sf&sf_value=Har&search=false&show_category=1&show_post_category=1&post_types=",
    method: "POST",
    mode: "cors",
    credentials: "include",
  });
  const data = (await res.json()) as Welcome;
  const posts = data.post[0].all.map((p) => p);

  const firstLink = posts[0];
  console.log(posts);
};

main();
