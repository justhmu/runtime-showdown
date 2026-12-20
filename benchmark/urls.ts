const baseUrl = "http://127.0.0.1:3001";

const urls: string[] = [];
for (let i = 1; i <= 100; ++i) {
  for (let j = 0; j < 10; ++j) {
    urls.push(`${baseUrl}/post/latest`);
  }
  for (let j = 0; j < 5; ++j) {
    urls.push(`${baseUrl}/post/${i}`);
  }
  urls.push(`${baseUrl}/post/create`);
}

export default urls;
