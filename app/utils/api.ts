export const getExplore = async () => {
  try {
    const res = await fetch(`https://www.jsonkeeper.com/b/4G1G`)
    const data = await res.json()
    return data
  }
  catch (error) {
    console.log(error)
  }
}

export const getLive = async () => {
  try {
    const res = await fetch(`https://www.jsonkeeper.com/b/VHHT`);
    const liveData = await res.json();
    return liveData;
  } catch (error) {
    console.log(error);
  }
};
export const getSearch = async () => {
  try {
    const res = await fetch(`https://www.jsonkeeper.com/b/5NPS`);
    const searchData = await res.json();
    return searchData;
  } catch (error) {
    console.log(error);
  }
};