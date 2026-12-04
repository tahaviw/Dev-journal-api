function getToday() {
    const today = new Date();
    return today.toLocaleDateString()
}
export default getToday