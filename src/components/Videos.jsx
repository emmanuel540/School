const Videos = () => {
  return (
    <div className="container mt-5">
        {/* section 1  */}
        <h2 className="text-center mb-4">Agrocart Grocery</h2>
        <section className="row">
            {/* child 1 goes here (col-md-4) */}
            <div className="col-md-4 mb-4">
            <iframe width="100%" height="220px" src="https://www.youtube.com/embed/l949PsP-BA4" title="the prettiest book shop ever ✨📖✨ #bookstore #bookshop #nyc #bookstores #booktok #novel #reader #fyp" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <h5 className="mt-2 text-center">All Accessories</h5>
                <p className="text-center text-muted">We have a variety of studying tools at SomaCart, welcome to the Study world.</p>
            </div>
            {/* child 2 goes here (col-md-4) */}
            <div className="col-md-4 mb-4">
            <iframe width="100%" height="220px" src="https://www.youtube.com/embed/LYWusgLc0iE" title="Open My Small Bookstore With Me 📚🛒 #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <h5 className="mt-2 text-center">SomaCart Nextdoor</h5>
                <p className="text-center text-muted">We have School Equipments at your disposal, order yours today.</p>
            </div>
            {/* child 3 goes here (col-md-4) */}
            <div className="col-md-4 mb-4">
            <iframe width="100%" height="220px" src="https://www.youtube.com/embed/KEXz4ZOobzM" title="A bookstore in Nepal 🇳🇵 📚 #books #mind #explore #peace #nepal #bookshop #love" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h5 className="mt-2 text-center">Study World</h5>
                <p className="text-center text-muted">SomaCart is the home for ambitious students, make an order today and shape your world.</p>
            </div>
        </section>
        {/* end of section 1  */}
        <hr className="my-5" />
        {/* section 2  */}
        {/* NB: You can copy paste section 1 and pasted it here  */}
    </div>
  )
}

export default Videos