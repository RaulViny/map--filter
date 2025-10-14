const companies = [
    { name: 'Samsung', marketValue: 50, CEO: 'Kim Hyun Suk', foundedOn: 1938 },
    { name: 'Microsoft', marketValue: 415, CEO: 'Satya Nadella', foundedOn: 1975 },
    { name: 'Intel', marketValue: 117, CEO: 'Brian Krzanich', foundedOn: 1968 },
    { name: 'Facebook', marketValue: 383, CEO: 'Mark Zuckerberg', foundedOn: 2004 },
    { name: 'Spotify', marketValue: 30, CEO: 'Daniel Ek', foundedOn: 2006 },
    { name: 'Apple', marketValue: 845, CEO: 'Tim Cook', foundedOn: 1976 },
]


// adicionar 10% do valor de mercado para cada uma
//filtrar companias fundadas antes de 90's
//somar valor de mercado das empresas restantes

const marketOldCompanies = companies.map(company => {
    company.marketValue = company.marketValue * 1.1;
    return company;
})
    .filter(company => company.foundedOn < 1990)
    .reduce((acc, company) => {
        return acc + company.marketValue
    }, 0)




console.log(marketOldCompanies)

